import { supabase } from '../supabaseClient.js';

const COMPONENTS = ['Assiduidade', 'Material didático', 'Trabalhos', 'Prova', 'Extra'];
const QUARTERS = [1, 2, 3, 4];

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}

function getGradeValues(value) {
    let values = value;
    if (typeof value === 'string' && /^\s*\{.*\}\s*$/.test(value)) {
        values = value.trim().slice(1, -1).split(',').map(item => item === '' ? null : item);
    }
    if (!Array.isArray(values)) return [null, null, null, null, null];
    return Array.from({ length: 5 }, (_, index) => {
        const item = values[index];
        if (item === null || item === undefined || item === '') return null;
        const number = Number(item);
        return Number.isFinite(number) ? number : null;
    });
}

function getActiveSubject() {
    const select = document.getElementById('users-subject-select');
    if (select?.value) return select.value.trim();

    const heading = document.querySelector('#users-subject-control .users-subject-copy strong');
    const match = String(heading?.textContent || '').trim().match(/^Notas de\s+(.+)$/i);
    return match?.[1]?.trim() || '';
}

function ensureDialog() {
    let dialog = document.getElementById('team-all-grades-modal');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'team-all-grades-modal';
    dialog.className = 'team-all-grades-dialog';
    dialog.setAttribute('aria-labelledby', 'team-all-grades-title');
    dialog.innerHTML = '<div class="team-all-grades-shell"></div>';
    document.body.appendChild(dialog);

    dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('[data-close-team-grades]')) {
            dialog.close();
        }
    });
    return dialog;
}

function renderDialog(dialog, grade, subject, students, gradeMap) {
    const quarterHeaders = QUARTERS.map(quarter =>
        '<th colspan="5" scope="colgroup">' + quarter + 'º Bimestre</th>'
    ).join('');
    const componentHeaders = QUARTERS.map(() =>
        COMPONENTS.map(component => '<th scope="col">' + escapeHtml(component) + '</th>').join('')
    ).join('');

    const rows = students.map(student => {
        const saved = gradeMap.get(String(student.id)) || {};
        const cells = QUARTERS.map(quarter => {
            const values = getGradeValues(saved['nota' + quarter]);
            return values.map(value => {
                const display = value === null
                    ? '<span class="team-grade-empty">—</span>'
                    : escapeHtml(value.toLocaleString('pt-BR', { maximumFractionDigits: 2 }));
                return '<td>' + display + '</td>';
            }).join('');
        }).join('');
        return '<tr><th scope="row">' + escapeHtml(student.name) + '</th>' + cells + '</tr>';
    }).join('');

    dialog.querySelector('.team-all-grades-shell').innerHTML =
        '<header class="team-all-grades-header">' +
            '<div><small>BOLETIM DA TURMA</small><h3 id="team-all-grades-title">Notas — ' + escapeHtml(grade) + '</h3>' +
            '<p>' + students.length + ' alunos · ' + escapeHtml(subject) + '</p></div>' +
            '<button type="button" class="team-all-grades-close" data-close-team-grades aria-label="Fechar"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
        '</header>' +
        '<div class="team-all-grades-scroll" tabindex="0" role="region" aria-label="Planilha de notas; use a rolagem horizontal para ver todos os campos">' +
            '<table class="team-all-grades-table"><thead><tr><th rowspan="2" scope="col">Aluno</th>' + quarterHeaders + '</tr>' +
            '<tr>' + componentHeaders + '</tr></thead><tbody>' + rows + '</tbody></table>' +
        '</div>' +
        '<p class="team-all-grades-hint">Os traços indicam campos ainda não preenchidos. No celular, deslize a planilha horizontalmente para consultar todos os campos.</p>' +
        '<footer><button type="button" class="btn-primary" data-close-team-grades>Fechar</button></footer>';
}

function renderLoading(dialog, grade, subject) {
    dialog.querySelector('.team-all-grades-shell').innerHTML =
        '<header class="team-all-grades-header"><div><small>BOLETIM DA TURMA</small><h3>Notas — ' +
        escapeHtml(grade) + '</h3><p>' + escapeHtml(subject) + '</p></div>' +
        '<button type="button" class="team-all-grades-close" data-close-team-grades aria-label="Fechar"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></header>' +
        '<p class="team-all-grades-status" role="status">Carregando notas da turma...</p>';
}

function showError(dialog, message) {
    const status = dialog.querySelector('.team-all-grades-status');
    if (status) status.textContent = message;
    else {
        const node = document.createElement('p');
        node.className = 'team-all-grades-status';
        node.setAttribute('role', 'alert');
        node.textContent = message;
        dialog.querySelector('.team-all-grades-shell')?.appendChild(node);
    }
}

async function openTeamGrades(button) {
    if (button.dataset.loading === 'true') return;
    const teamSection = button.closest('.team-section');
    const content = button.closest('.team-content');
    const grade = teamSection?.querySelector('.team-grade-badge')?.textContent.trim() || '';
    const studentRows = Array.from(content?.querySelectorAll('.users-table tbody tr[id^="row-"]') || []);
    const students = studentRows.map(row => ({
        id: row.id.replace(/^row-/, ''),
        name: row.cells[0]?.textContent.trim() || 'Aluno'
    })).filter(student => student.id);

    if (!grade || !students.length) return;

    const subject = getActiveSubject();
    const dialog = ensureDialog();
    button.dataset.loading = 'true';
    button.disabled = true;

    try {
        if (!subject) throw new Error('Não foi possível identificar a disciplina selecionada.');
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        const teacherId = sessionData?.session?.user?.id;
        if (!teacherId) throw new Error('Sua sessão expirou. Entre novamente no EduPlan.');

        renderLoading(dialog, grade, subject);
        if (!dialog.open) dialog.showModal();

        const { data, error } = await supabase
            .from('student_subject_grades')
            .select('student_id, nota1, nota2, nota3, nota4')
            .eq('subject', subject)
            .eq('updated_by', teacherId)
            .in('student_id', students.map(student => Number(student.id)));

        if (error) throw error;
        const gradeMap = new Map((data || []).map(record => [String(record.student_id), record]));
        renderDialog(dialog, grade, subject, students, gradeMap);
    } catch (error) {
        console.error('Erro ao carregar planilha de notas da turma:', error);
        if (!dialog.open) dialog.showModal();
        showError(dialog, 'Não foi possível carregar as notas. ' + (error?.message || 'Tente novamente.'));
    } finally {
        button.dataset.loading = 'false';
        button.disabled = false;
    }
}

function installTeamButtons() {
    const container = document.getElementById('users-container');
    if (!container) return;

    const addButtons = () => {
        container.querySelectorAll('.team-section .team-content').forEach(content => {
            if (content.querySelector('[data-view-team-grades]')) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'team-view-grades-button';
            button.dataset.viewTeamGrades = 'true';
            button.innerHTML = '<i class="fa-solid fa-table" aria-hidden="true"></i> Ver todas as notas';
            content.insertBefore(button, content.firstChild);
        });
    };

    container.addEventListener('click', event => {
        const button = event.target.closest('[data-view-team-grades]');
        if (button && container.contains(button)) openTeamGrades(button);
    });

    addButtons();
    const observer = new MutationObserver(addButtons);
    observer.observe(container, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installTeamButtons, { once: true });
} else {
    installTeamButtons();
}

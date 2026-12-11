const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
const status = document.getElementById('filter-status');

for (const button of filters) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    for (const filter of filters) {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    }
    let visible = 0;
    for (const project of projects) {
      const show = category === 'all' || project.dataset.category === category;
      project.hidden = !show;
      if (show) visible++;
    }
    status.textContent = `Showing ${visible} ${visible === 1 ? 'project' : 'projects'}.`;
  });
}

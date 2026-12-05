    empty.textContent = "Nenhum conteúdo encontrado.";

    modulesList.appendChild(empty);
  }
}

// ---------- PESQUISA E FILTROS ----------

searchInput.addEventListener("input", renderModules);
filterSelect.addEventListener("change", renderModules);

// ---------- ANOTAÇÕES ----------

notesArea.value = localStorage.getItem(STORAGE_NOTES) || "";

notesArea.addEventListener("input", () => {
  localStorage.setItem(STORAGE_NOTES, notesArea.value);

  saveStatus.textContent = "Anotações salvas";
});

clearNotes.addEventListener("click", () => {
  const confirmed = confirm(
    "Deseja realmente apagar todas as suas anotações?"
  );

  if (!confirmed) return;

  notesArea.value = "";

  localStorage.removeItem(STORAGE_NOTES);

  saveStatus.textContent = "Anotações apagadas";
});

// ---------- EXPORTAR BACKUP ----------

exportBtn.addEventListener("click", () => {
  const backup = {
    project: "Cybersecurity Red Team Study Tracker",
    exportDate: new Date().toISOString(),
    progress,
    notes: notesArea.value
  };

  const content = JSON.stringify(backup, null, 2);

  const blob = new Blob([content], {
    type: "application/json"
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "redteam-backup.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

// ---------- INICIALIZAÇÃO ----------

renderModules();
updateDashboard();

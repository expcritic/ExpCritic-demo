(() => {
  const columns = [
    ["prompt", "Prompt"],
    ["base", "Base (Step 0)"],
    ["expcritic", "Content + ExpCritic (Ours)"],
    ["content", "Content only"],
    ["btrm", "Content + SpeechJudge-BTRM"],
    ["ce", "Content + Audiobox CE"],
    ["cu", "Content + Audiobox CU"],
    ["deear", "Content + DeEAR Expressive Scorer"]
  ];
  const audioKind = key => key === "prompt" ? "Reference" : "Synthetic";
  const samples = window.EXPCRITIC_SAMPLES;
  for (const table of document.querySelectorAll("table[data-subset]")) {
    const head = table.createTHead();
    const header = head.insertRow();
    for (const [key, title] of [[null, "Target Text"], ...columns]) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = title;
      if (key) {
        const kind = document.createElement("span");
        kind.className = "audio-kind";
        kind.textContent = audioKind(key);
        cell.prepend(kind);
      }
      cell.style.cssText = key === null
        ? "width: 220px; vertical-align: middle; text-align: center; background-color: white; z-index: 2;"
        : "vertical-align: top; text-align: center; width: 200px;";
      if (key === "expcritic") {
        cell.classList.add("table-expcritic");
      }
      header.append(cell);
    }
    const body = table.createTBody();
    if (!Array.isArray(samples)) {
      const cell = body.insertRow().insertCell();
      cell.colSpan = columns.length + 1;
      cell.textContent = "Audio manifest is missing.";
      continue;
    }
    for (const sample of samples.filter(item => item.subset === table.dataset.subset)) {
      const row = body.insertRow();
      const text = row.insertCell();
      text.style.cssText = "width: 220px; vertical-align: middle; text-align: center; background-color: white; z-index: 1;";
      text.textContent = sample.target_text;
      for (const [key, title] of columns) {
        const cell = row.insertCell();
        cell.style.cssText = "vertical-align: middle; text-align: center;";
        if (key === "expcritic") {
          cell.classList.add("table-expcritic");
        }
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.style.width = "190px";
        audio.setAttribute("aria-label", audioKind(key) + " audio, " + title);
        const source = document.createElement("source");
        source.src = sample.audio[key];
        source.type = "audio/wav";
        audio.append(source, "Your browser does not support the audio element.");
        cell.append(audio);
      }
    }
  }
})();

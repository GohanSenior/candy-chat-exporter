(async () => {
    const conversationId = prompt(
        "Veuillez entrer l'ID de la conversation à exporter :",
        "123456789",
    )?.trim();

    if (!conversationId) {
        alert("Aucun ID renseigné. Export annulé.");
        throw new Error("Aucun ID renseigné.");
    }

    if (!/^\d+$/.test(conversationId)) {
        alert("L'ID doit contenir uniquement des chiffres.");
        throw new Error("ID invalide.");
    }
    function decodeHtml(text) {
        const textarea = document.createElement("textarea");
        textarea.innerHTML = text;
        return textarea.value;
    }
    let nextUrl = `/messages/load.turbo_stream?conversation_id=${conversationId}&locale=fr`;
    const visited = new Set();
    const messages = [];
    while (nextUrl && !visited.has(nextUrl)) {
        visited.add(nextUrl);
        console.log("Chargement :", nextUrl);
        const response = await fetch(nextUrl, {
            credentials: "include",
        });
        const html = await response.text();
        const messageBlocks = html.matchAll(
            /data-lifelike--message-context-menu-message-id-value="(\d+)"[\s\S]*?data-lifelike--message-context-menu-author-value="([^"]+)"[\s\S]*?data-lifelike--message-context-menu-body-value="([\s\S]*?)"/g,
        );
        let pageCount = 0;
        for (const match of messageBlocks) {
            pageCount++;
            const id = Number(match[1]);
            const author = decodeHtml(match[2]);
            let body = match[3];
            body = body.replace(/<br\s*\/?>/gi, "\n");
            body = decodeHtml(body);
            body = body.replace(/\n{3,}/g, "\n\n").trim();
            messages.push({
                id,
                author,
                body,
            });
        }
        console.log(`Messages trouvés sur cette page : ${pageCount}`);
        const pageMatch = html.match(
            /<turbo-frame[^>]+id="pagination"[^>]+src="([^"]+)"/,
        );
        nextUrl = pageMatch ? pageMatch[1].replace(/&amp;/g, "&") : null;
        console.log("Page suivante :", nextUrl);
    }
    console.log(`Messages récupérés avant tri : ${messages.length}`);
    // Tri chronologique via l'ID
    messages.sort((a, b) => a.id - b.id);
    console.log(`Messages après tri : ${messages.length}`);
    let output = "";
    for (const msg of messages) {
        output += `[${msg.author}]\n`;
        output += msg.body;
        output += "\n\n";
        output += "══════════════════════════════════════\n\n";
    }
    console.log(`Taille du texte généré : ${output.length} caractères`);
    if (!output.length) {
        console.error("Aucun message exporté.");
        return;
    }
    const blob = new Blob([output], {
        type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `conversation_${conversationId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);
    console.log("✅ Export terminé");
})();

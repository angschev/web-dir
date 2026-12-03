const container = document.getElementById('listing');

fetch('./main.json')
.then((res) => res.json())
.then((data) => {
    const basePath = data.parent; // ./sw/
    data.sites.forEach((site) => {
        const type = site.type;
        const link = document.createElement('a');
        switch (type) {
        case 0:
            link.href = `${basePath}${site.folder}/main.html`;
            break;
        case 1: // external
            link.href = `${site.link}`;
        }
        link.textContent = site.title;
        link.title = site.description;
        link.style.display = 'block';
        container.appendChild(link);
    });
})
.catch((err) => {
    console.error("Could not load site listing:", err);
    container.textContent = "Failed to load directory.";
});

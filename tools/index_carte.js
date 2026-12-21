// Projection publique sans contenu des cours ni données de progression.
// Régénérer après modification de unified_modules.json : node tools/index_carte.js
const fs = require('node:fs');
const path = require('node:path');
function project(modules) {
    return modules.map(m => ({
        id:m.id, name:m.name,
        norms:m.norms.map(n=>[n.id, n.code, n.title, n.cross_refs||[]]),
        lessons:m.lessons_ifp.map(l=>[l.id, l.title, l.cross_refs||[], l.topics||[]]),
        notes:m.lessons_notion.map(l=>l.concept)
    }));
}
if (require.main === module) {
    const data = project(require('../data/unified_modules.json').modules);
    fs.writeFileSync(path.join(__dirname,'../data/carte_modules.json'),JSON.stringify(data)+'\n');
}
module.exports=project;

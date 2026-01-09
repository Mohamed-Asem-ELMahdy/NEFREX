// ==========================================
// 1. CONFIGURATION
// ==========================================
const width = window.innerWidth;
let height = window.innerHeight; 

const baseRectWidth = 240;
const headerHeight = 40;
const rowHeight = 28;

// Create Buttons Container
const uiContainer = d3.select("#canvas-container").insert("div", ":first-child")
    .style("position", "fixed")
    .style("top", "10px")
    .style("left", "10px")
    .style("z-index", "1000");

// Reset Button
uiContainer.append("button")
    .text("↺ Reset Layout")
    .style("padding", "8px 12px")
    .style("background", "white")
    .style("border", "1px solid #ccc")
    .style("border-radius", "4px")
    .style("cursor", "pointer")
    .style("box-shadow", "0 2px 4px rgba(0,0,0,0.1)")
    .on("click", () => {
        if(confirm("Reset all positions to default?")) {
            localStorage.removeItem('mermaid-er-layout');
            location.reload();
        }
    });

// INITIAL SVG
const svg = d3.select("#canvas-container").append("svg")
    .attr("width", width)
    .attr("height", height)
    .style("background-color", "#f8f9fa")
    .style("font-family", "Consolas, monospace")
    // Ensure overflow allows scrolling
    .style("display", "block"); 

// ==========================================
// 2. MARKERS
// ==========================================
const defs = svg.append("defs");
function createMarker(id, path, fill="none", stroke="black") {
    defs.append("marker")
        .attr("id", id).attr("viewBox", "0 -10 20 20")
        .attr("refX", 18).attr("refY", 0)
        .attr("markerWidth", 10).attr("markerHeight", 10)
        .attr("orient", "auto")
        .append("path").attr("d", path).attr("fill", fill).attr("stroke", stroke).attr("stroke-width", 2);
}
createMarker("end-many", "M20,0 L0,-10 M20,0 L0,10 M5,0 L5,0"); 
createMarker("end-one-many", "M20,0 L0,-10 M20,0 L0,10 M12,-10 L12,10");
createMarker("end-zero-many", "M20,0 L0,-10 M20,0 L0,10 M15,0 A4,4 0 1,1 7,0 A4,4 0 1,1 15,0", "white");
createMarker("end-only-one", "M5,-10 L5,10 M12,-10 L12,10");
createMarker("end-zero-one", "M12,-10 L12,10 M10,0 A4,4 0 1,1 2,0 A4,4 0 1,1 10,0", "white");
createMarker("end-arrow", "M0,-6 L12,0 L0,6 Z", "#555", "none");

const linkGroup = svg.append("g").attr("class", "links");
const labelGroup = svg.append("g").attr("class", "labels");
const nodeGroup = svg.append("g").attr("class", "nodes");


// ==========================================
// 3. FETCH & PARSE
// ==========================================
fetch('./scheme.mmd')
    .then(r => r.text())
    .then(text => {
        const data = parseMermaidER(text);
        if (data.nodes.length > 0) {
            document.getElementById('status').innerHTML = `<span style="color:green">✔ Loaded ${data.nodes.length} entities.</span>`;
            initDiagram(data.nodes, data.links);
        } else {
            document.getElementById('status').innerText = "⚠ No entities found.";
        }
    })
    .catch(err => console.error(err));


// ==========================================
// 4. PARSER LOGIC
// ==========================================
function parseMermaidER(text) {
    const divMatch = text.match(/<div id="mermaid-source"[^>]*>([\s\S]*?)<\/div>/);
    const content = divMatch ? divMatch[1] : text;
    const lines = content.split('\n');
    let nodesMap = new Map();
    let links = [];
    let currentEntity = null;

    lines.forEach(raw => {
        const line = raw.trim();
        if (!line || line.startsWith('%%') || line.startsWith('erDiagram')) return;
        if (line === '}') { currentEntity = null; return; }

        const entityStart = line.match(/^([a-zA-Z0-9_]+)\s*\{/);
        if (entityStart) {
            const name = entityStart[1];
            currentEntity = name;
            if (!nodesMap.has(name)) nodesMap.set(name, { id: name, fields: [] });
            return;
        }

        if (currentEntity) {
            const parts = line.split(/\s+/);
            if (parts.length >= 2 && parts[0] !== '}') {
                nodesMap.get(currentEntity).fields.push({
                    type: parts[0], name: parts[1], constraint: parts[2] || ''
                });
            }
            return;
        }

        const relMatch = line.match(/^([a-zA-Z0-9_]+)\s+([|o{}+.<>-]+)\s+([a-zA-Z0-9_]+)(?:\s+:\s+"?(.+?)"?)?$/);
        if (relMatch) {
            const source = relMatch[1];
            const symbol = relMatch[2];
            const target = relMatch[3];
            const label = relMatch[4] || "";

            if (!nodesMap.has(source)) nodesMap.set(source, { id: source, fields: [] });
            if (!nodesMap.has(target)) nodesMap.set(target, { id: target, fields: [] });

            links.push({ source, target, label, symbol });
        }
    });

    // LAYOUT LOGIC
    const savedLayout = JSON.parse(localStorage.getItem('mermaid-er-layout') || '{}');
    const columns = 5; 
    const colWidth = 350; 
    const rowHeightSpace = 400; 

    const gridWidth = columns * colWidth;
    const startX = Math.max(50, (width - gridWidth) / 2);

    const nodesArray = Array.from(nodesMap.values()).map((node, i) => {
        const saved = savedLayout[node.id];
        return {
            id: node.id,
            fields: node.fields,
            width: baseRectWidth,
            height: headerHeight + (node.fields.length * rowHeight) + 15,
            x: saved ? saved.x : (startX + (i % columns) * colWidth),
            y: saved ? saved.y : (50 + Math.floor(i / columns) * rowHeightSpace)
        };
    });

    // INITIAL HEIGHT CALCULATION
    const totalRows = Math.ceil(nodesArray.length / columns);
    const requiredHeight = (totalRows * rowHeightSpace) + 400; 
    svg.attr("height", Math.max(height, requiredHeight));
    
    // Also Check Width (if layout is wide)
    const requiredWidth = startX + gridWidth + 200;
    svg.attr("width", Math.max(width, requiredWidth));

    return { nodes: nodesArray, links: links };
}

function getMarkerId(symbolEnd) {
    if (symbolEnd.includes("o{")) return "url(#end-zero-many)";
    if (symbolEnd.includes("|{")) return "url(#end-one-many)";
    if (symbolEnd.includes("||")) return "url(#end-only-one)";
    if (symbolEnd.includes("o|")) return "url(#end-zero-one)";
    if (symbolEnd.includes("{"))  return "url(#end-many)";
    if (symbolEnd.includes(">"))  return "url(#end-arrow)";
    return null; 
}

function getRectIntersection(p1, p2, rect) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const w = rect.width / 2;
    const h = rect.height / 2;
    const cx = rect.x + w;
    const cy = rect.y + h;
    if (dx === 0 && dy === 0) return { x: cx, y: cy };
    const tanPhi = h / w;
    const tanTheta = Math.abs(dy / dx);
    let qx, qy;
    if (tanTheta <= tanPhi) { qx = w; qy = w * tanTheta; } 
    else { qx = h / tanTheta; qy = h; }
    if (dx < 0) qx = -qx; if (dy < 0) qy = -qy;
    return { x: cx + qx, y: cy + qy };
}

// ==========================================
// 5. RENDER LOGIC (Auto-Expand on Drag)
// ==========================================
function initDiagram(nodesData, linksData) {
    linksData.forEach(link => {
        link.sourceNode = nodesData.find(n => n.id === link.source);
        link.targetNode = nodesData.find(n => n.id === link.target);
    });

    const linkPaths = linkGroup.selectAll("path")
        .data(linksData).enter().append("path")
        .attr("class", "link")
        .attr("fill", "none")
        .attr("stroke", "#555")
        .attr("stroke-width", 2)
        .attr("marker-end", d => {
            const parts = d.symbol.split(/-+|\.+/);
            return getMarkerId(parts[parts.length - 1]);
        });

    const linkLabels = labelGroup.selectAll("text")
        .data(linksData).enter().append("text")
        .attr("dy", -5).attr("text-anchor", "middle")
        .style("font-size", "11px").style("fill", "#007bff").style("background", "white")
        .text(d => d.label);

    const nodes = nodeGroup.selectAll("g")
        .data(nodesData).enter().append("g")
        .attr("transform", d => `translate(${d.x}, ${d.y})`)
        .call(d3.drag()
            .on("start", function() { d3.select(this).raise(); })
            .on("drag", function(event, d) {
                d.x = event.x; 
                d.y = event.y;
                
                // --- AUTO EXPAND LOGIC START ---
                // If dragging near the bottom, increase SVG height
                const currentH = parseFloat(svg.attr("height"));
                const currentW = parseFloat(svg.attr("width"));
                
                // If box bottom is within 100px of canvas bottom, add 200px
                if (d.y + d.height > currentH - 100) {
                    svg.attr("height", currentH + 200);
                }
                
                // If box right is within 100px of canvas right, add 200px
                if (d.x + d.width > currentW - 100) {
                    svg.attr("width", currentW + 200);
                }
                // --- AUTO EXPAND LOGIC END ---

                d3.select(this).attr("transform", `translate(${d.x}, ${d.y})`);
                updateLayout();
            })
            .on("end", function() { saveLayout(nodesData); })
        );

    nodes.append("rect")
        .attr("width", d => d.width).attr("height", d => d.height)
        .attr("fill", "white").attr("stroke", "#333").attr("stroke-width", 1.5).attr("rx", 6)
        .style("filter", "drop-shadow(0px 4px 6px rgba(0,0,0,0.1))");

    nodes.append("foreignObject")
        .attr("width", d => d.width).attr("height", d => d.height)
        .append("xhtml:div")
        .style("width", "100%").style("height", "100%").style("overflow", "hidden").style("border-radius", "6px")
        .html(d => `
            <div style="background:#333; color:white; padding:8px; text-align:center; font-weight:bold;">${d.id}</div>
            <div style="padding:8px; font-size:11px; line-height:1.5;">
                ${d.fields.map(f => `
                    <div style="display:flex; justify-content:space-between; border-bottom:1px solid #eee;">
                        <span style="font-weight:bold;">${f.name}</span>
                        <span><span style="color:#666;">${f.type}</span>${f.constraint ? `<span style="color:#e91e63; margin-left:3px;">${f.constraint}</span>` : ''}</span>
                    </div>
                `).join('')}
            </div>
        `);

    function updateLayout() {
        linkPaths.attr("d", d => {
            const src = d.sourceNode; const tgt = d.targetNode;
            const srcCenter = { x: src.x + src.width/2, y: src.y + src.height/2 };
            const tgtCenter = { x: tgt.x + tgt.width/2, y: tgt.y + tgt.height/2 };
            const p1 = getRectIntersection(tgtCenter, srcCenter, src);
            const p2 = getRectIntersection(srcCenter, tgtCenter, tgt);
            const dx = p2.x - p1.x; const dy = p2.y - p1.y;
            const isVertical = Math.abs(dy) > Math.abs(dx);
            if (isVertical) {
                const curv = Math.abs(dy) * 0.5;
                const cY1 = p1.y + (dy > 0 ? curv : -curv);
                const cY2 = p2.y - (dy > 0 ? curv : -curv);
                return `M ${p1.x} ${p1.y} C ${p1.x} ${cY1}, ${p2.x} ${cY2}, ${p2.x} ${p2.y}`;
            } else {
                const curv = Math.abs(dx) * 0.5;
                const cX1 = p1.x + (dx > 0 ? curv : -curv);
                const cX2 = p2.x - (dx > 0 ? curv : -curv);
                return `M ${p1.x} ${p1.y} C ${cX1} ${p1.y}, ${cX2} ${p2.y}, ${p2.x} ${p2.y}`;
            }
        });
        linkLabels
            .attr("x", d => (d.sourceNode.x + d.targetNode.x + d.sourceNode.width) / 2)
            .attr("y", d => (d.sourceNode.y + d.targetNode.y + d.sourceNode.height) / 2);
    }
    updateLayout();
}

function saveLayout(nodes) {
    const layout = {};
    nodes.forEach(n => { layout[n.id] = { x: n.x, y: n.y }; });
    localStorage.setItem('mermaid-er-layout', JSON.stringify(layout));
}
/**
 * @schema 2.28
 * @input spacing: number = 24
 * @input size: number = 2
 * @input color: color = #D9D9E0
 */
const s = pencil.input.spacing, d = pencil.input.size, out = [];
for (let y = s/2; y < pencil.height; y += s) for (let x = s/2; x < pencil.width; x += s)
  out.push({type:"ellipse", name:"Dot", x:x-d/2, y:y-d/2, width:d, height:d, fill:pencil.input.color});
return out;
export function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
export function button(text, action, cls) {
  const b = el('button', text, cls);
  b.type = 'button';
  b.onclick = action;
  return b;
}
export function group(cls, ...children) {
  const box = el('div', undefined, cls);
  box.append(...children);
  return box;
}
export function select(label, entries) {
  const node = el('label', label);
  const input = el('select');
  for (const [key, val] of entries) input.add(new Option(val, key));
  node.append(input);
  return { node, input };
}
export function status(text) {
  const note = el('p', text, 'notice');
  note.setAttribute('role', 'status');
  return note;
}

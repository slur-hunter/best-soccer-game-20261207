// input.js — keyboard + mouse, with an aim point for passes.
// One job: read keys/buttons into a plain object the loop consumes.
export function makeInput(canvas) {
  const input = {
    up: false, down: false, left: false, right: false,
    sprint: false, shootHeld: false, passPressed: false,
    mouseX: 0, mouseY: 0, mouseDown: false,
    enterPressed: false, restartPressed: false, mutePressed: false,
  };
  const keymap = {
    ArrowUp: 'up', KeyW: 'up',
    ArrowDown: 'down', KeyS: 'down',
    ArrowLeft: 'left', KeyA: 'left',
    ArrowRight: 'right', KeyD: 'right',
    ShiftLeft: 'sprint', ShiftRight: 'sprint',
    Space: 'shootHeld',
  };
  window.addEventListener('keydown', (e) => {
    if (keymap[e.code] !== undefined) { input[keymap[e.code]] = true; e.preventDefault(); }
    if (e.code === 'KeyX') input.passPressed = true;
    if (e.code === 'Enter') input.enterPressed = true;
    if (e.code === 'KeyR') input.restartPressed = true;
    if (e.code === 'KeyM') input.mutePressed = true;
  });
  window.addEventListener('keyup', (e) => {
    if (keymap[e.code] !== undefined) input[keymap[e.code]] = false;
  });
  canvas.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    input.mouseX = ((e.clientX - r.left) / r.width) * canvas.width;
    input.mouseY = ((e.clientY - r.top) / r.height) * canvas.height;
  });
  canvas.addEventListener('mousedown', (e) => {
    input.mouseDown = true;
    const r = canvas.getBoundingClientRect();
    input.mouseX = ((e.clientX - r.left) / r.width) * canvas.width;
    input.mouseY = ((e.clientY - r.top) / r.height) * canvas.height;
  });
  window.addEventListener('mouseup', () => { input.mouseDown = false; });
  return input;
}

export function consume(input, key) {
  const v = input[key];
  input[key] = false;
  return v;
}

const coach = document.querySelector('#coach');
const player = document.querySelector('#player');
const action = document.querySelector('#action');
const drills = [...document.querySelectorAll('#drills input')];
const progress = document.querySelector('progress');
const statusText = document.querySelector('#status');
const title = document.querySelector('#plan-title');
const hint = document.querySelector('#hint');

// Before assignment, checks select drills. After assignment, they track completion.
let assigned = false;
let playerView = false;

function updateProgress() {
    const visible = drills.filter(drill => !drill.closest('label').hidden);
    const count = visible.filter(drill => drill.checked).length;
    progress.max = visible.length;
    progress.value = assigned ? count : 0;
    progress.hidden = !assigned;
    action.disabled = !assigned && !playerView && !count;
    if (assigned) {
        statusText.textContent = count + ' of ' + visible.length + ' drills complete';
        if (playerView) {
            title.textContent = count === visible.length ? 'Workout complete!' : 'Today’s drills';
        }
    } else {
        statusText.textContent = playerView ? 'No assignment yet' :
            count + (count === 1 ? ' drill selected' : ' drills selected');
    }
}

function showView(asPlayer) {
    playerView = asPlayer;
    coach.setAttribute('aria-pressed', String(!asPlayer));
    player.setAttribute('aria-pressed', String(asPlayer));
    document.querySelector('#drills').hidden = asPlayer && !assigned;
    drills.forEach(drill => { drill.disabled = assigned ? !asPlayer : asPlayer; });

    if (!assigned) {
        title.textContent = asPlayer ? 'Awaiting a workout' : 'Choose drills for Alex';
        hint.textContent = asPlayer ? 'Switch to the coach to assign your first workout.' :
            'Select at least one drill for this session.';
        action.textContent = asPlayer ? 'Switch to coach' : 'Assign to Alex';
    } else if (asPlayer) {
        hint.textContent = 'Check off drills as Alex, then see what the coach sees.';
        action.textContent = 'View coach report';
    } else {
        title.textContent = 'Alex’s progress';
        hint.textContent = 'Only the player can mark drills complete. Reset the demo to build a new workout.';
        action.textContent = 'Switch to player';
    }
    updateProgress();
}

action.addEventListener('click', () => {
    if (!assigned && !playerView) {
        drills.forEach(drill => {
            drill.closest('label').hidden = !drill.checked;
            drill.checked = false;
        });
        assigned = true;
    }
    showView(!playerView);
    (playerView ? player : coach).focus();
});

coach.addEventListener('click', () => showView(false));
player.addEventListener('click', () => showView(true));
document.querySelector('#drills').addEventListener('change', updateProgress);
function resetDemo() {
    assigned = false;
    drills.forEach(drill => {
        drill.checked = drill.defaultChecked;
        drill.closest('label').hidden = false;
    });
    showView(false);
}
document.querySelector('#reset').addEventListener('click', resetDemo);
resetDemo();

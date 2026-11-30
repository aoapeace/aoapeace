const encouragementMessages = [
  'Take a breath. Progress doesn’t have to be perfect to count.',
  'You don’t have to do it all today. One small step is a lovely start.',
  'Look at you, making room for the things that matter.',
  'Rest is part of the journey, too. You’re allowed to go at your own pace.',
  'A little progress is still progress. Keep being kind to yourself.'
];

const encouragementButton = document.querySelector('#encouragement-button');
const encouragementMessage = document.querySelector('#encouragement-message');
const winForm = document.querySelector('#win-form');
const winInput = document.querySelector('#win-input');
const inputHint = document.querySelector('#input-hint');
const winList = document.querySelector('#win-list');
const winCount = document.querySelector('#win-count');
const emptyState = document.querySelector('#empty-state');

let encouragementIndex = 0;

encouragementButton.addEventListener('click', () => {
  encouragementIndex = (encouragementIndex + 1) % encouragementMessages.length;
  encouragementMessage.textContent = encouragementMessages[encouragementIndex];
});

winInput.addEventListener('input', () => {
  const trimmedValue = winInput.value.trim();
  const isLong = winInput.value.length >= 35;

  winInput.classList.toggle('has-text', trimmedValue.length > 0 && !isLong);
  winInput.classList.toggle('is-long', isLong);
  inputHint.classList.toggle('is-ready', trimmedValue.length > 0 && !isLong);
  inputHint.classList.toggle('is-long', isLong);

  if (isLong) {
    inputHint.textContent = 'That’s a big win! You can add it just as it is.';
  } else if (trimmedValue.length > 0) {
    inputHint.textContent = `Sounds good: “${trimmedValue}”`;
  } else {
    inputHint.textContent = 'Your next win will show up here as you type.';
  }
});

winForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const winText = winInput.value.trim();

  if (!winText) {
    winInput.focus();
    return;
  }

  const winItem = document.createElement('li');
  winItem.className = 'win-item';

  const winLabel = document.createElement('span');
  winLabel.className = 'win-text';
  winLabel.textContent = winText;

  const removeButton = document.createElement('button');
  removeButton.className = 'remove-button';
  removeButton.type = 'button';
  removeButton.textContent = 'Remove';
  removeButton.setAttribute('aria-label', `Remove ${winText}`);
  removeButton.addEventListener('click', () => {
    winItem.remove();
    updateListSummary();
  });

  winItem.appendChild(winLabel);
  winItem.appendChild(removeButton);
  winList.appendChild(winItem);

  winForm.reset();
  winInput.classList.remove('has-text', 'is-long');
  inputHint.classList.remove('is-ready', 'is-long');
  inputHint.textContent = 'Your next win will show up here as you type.';
  winInput.focus();
  updateListSummary();
});

function updateListSummary() {
  const numberOfWins = winList.children.length;
  winCount.textContent = `${numberOfWins} ${numberOfWins === 1 ? 'win' : 'wins'}`;
  emptyState.hidden = numberOfWins > 0;
}

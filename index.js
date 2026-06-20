// Scroll down to the letter section when "Read My Heart" is clicked
document.getElementById('readBtn').addEventListener('click', function () {
  document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
});

// Open the letter when the heart seal is tapped
document.getElementById('sealBtn').addEventListener('click', function () {
  document.getElementById('letterCard').classList.add('open');
  document.getElementById('sealBtn').classList.add('hidden');
  document.getElementById('sealHint').style.display = 'none';
});

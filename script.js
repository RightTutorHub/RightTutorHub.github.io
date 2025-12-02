// Minimal client-side handling: save tutor applications to localStorage (for demo)
document.getElementById('tutorForm').addEventListener('submit', function(e){
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    phone: form.phone.value,
    subject: form.subject.value,
    city: form.city.value,
    bio: form.bio.value,
    time: new Date().toISOString()
  };
  // save to localStorage list 'rt_hub_tutors'
  const key = 'rt_hub_tutors';
  const arr = JSON.parse(localStorage.getItem(key) || '[]');
  arr.push(data);
  localStorage.setItem(key, JSON.stringify(arr));
  alert('धन्यवाद! आपकी application receive हो गयी है.');
  form.reset();
});

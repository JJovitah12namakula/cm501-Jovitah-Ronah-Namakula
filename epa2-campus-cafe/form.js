// Accessible form validation for contact.html (WCAG 3.3.1 Error Identification, 3.3.3 Error Suggestion).
// Without JavaScript the browser's built-in validation still works, because the fields keep
// their `required` and type attributes. With JavaScript we show our own messages.
(function () {
  var form = document.getElementById('contact-form');
  var summary = document.getElementById('error-summary');
  if (!form || !summary) return;

  var messages = {
    name: { valueMissing: 'Enter your name.' },
    email: {
      valueMissing: 'Enter your email address.',
      typeMismatch: 'Enter an email address in the format name@example.com.'
    },
    msg: { valueMissing: 'Enter a message.' }
  };

  function clearError(field) {
    field.removeAttribute('aria-invalid');
    var old = document.getElementById(field.id + '-error');
    if (old) old.remove();
    var ids = (field.getAttribute('aria-describedby') || '').split(' ').filter(function (id) {
      return id && id !== field.id + '-error';
    });
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  }

  function showError(field, text) {
    clearError(field);
    field.setAttribute('aria-invalid', 'true');
    var p = document.createElement('p');
    p.className = 'error';
    p.id = field.id + '-error';
    p.textContent = text;
    field.parentNode.appendChild(p);
    var ids = (field.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    ids.push(p.id);
    field.setAttribute('aria-describedby', ids.join(' '));
  }

  form.addEventListener('submit', function (event) {
    var problems = [];
    Array.prototype.forEach.call(form.elements, function (field) {
      if (!field.id || !field.willValidate) return;
      clearError(field);
      if (field.validity.valid) return;
      var set = messages[field.id] || {};
      var text = field.validity.valueMissing ? set.valueMissing :
                 field.validity.typeMismatch ? set.typeMismatch : field.validationMessage;
      showError(field, text || field.validationMessage);
      problems.push({ field: field, text: text || field.validationMessage });
    });

    if (!problems.length) { summary.hidden = true; return; }

    event.preventDefault();
    summary.innerHTML = '';
    var h = document.createElement('h3');
    h.textContent = problems.length === 1 ? 'There is 1 problem' : 'There are ' + problems.length + ' problems';
    var ul = document.createElement('ul');
    problems.forEach(function (p) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + p.field.id;
      a.textContent = p.text;
      a.addEventListener('click', function (e) { e.preventDefault(); p.field.focus(); });
      li.appendChild(a);
      ul.appendChild(li);
    });
    summary.appendChild(h);
    summary.appendChild(ul);
    summary.hidden = false;
    summary.focus();
  });

  // Remove a field's message as soon as the visitor fixes it.
  form.addEventListener('input', function (event) {
    var f = event.target;
    if (f.getAttribute && f.getAttribute('aria-invalid') === 'true' && f.validity.valid) clearError(f);
  });
})();

const form = document.getElementById('projectForm');
  const modal = document.getElementById('thankYouModal');

  form.addEventListener('submit', async function(e) {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    business: form.business.value,
    email: form.email.value,
    phone: form.phone.value,
    package: form.package.value,
    details: form.details.value
  };

  await fetch("https://script.google.com/a/macros/thewebsmithagency.com/s/AKfycbxzM2TGL6kjjWaXZ5gBLWm-1d6ex8wXGr_O9Ft7PbgZafhcj5by2UIWJI0Lh8LF-Xyy/exec", {
    method: "POST",
    contentType: "application/json",
    body: JSON.stringify(formData)
  });

  modal.style.display = "flex";
  form.reset();
});


  // Pre-select package from URL
  const params = new URLSearchParams(window.location.search);
  const selectedPackage = params.get("package");
  const dropdown = document.getElementById("package");
  if (selectedPackage) dropdown.value = selectedPackage;

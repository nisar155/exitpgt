document.addEventListener('DOMContentLoaded',()=> {
	const navToggle = document.getElementById('navToggle');
	const mainNav = document.getElementById('mainNav');
	navToggle.addEventListener('click',()=> {
		mainNav.style.display = mainNav.style.display === 'block' ? '' : 'block';
	});
	document.getElementById('year').textContent = new Date().getFullYear();

	const form = document.getElementById('contactForm');
	form.addEventListener('submit',(e)=> {
		e.preventDefault();
		alert('Thanks — this demo does not send messages. Replace with your backend endpoint.');
		form.reset();
	});
});

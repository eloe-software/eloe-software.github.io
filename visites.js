// Affiche le nombre total de visites sur la page « Visites du site ».
// Demande l'option « Allow adding visitor counts on your website » dans les réglages de GoatCounter.
// Même compte que dans compteur.js, qui n'est pas chargé ici pour ne pas compter cette page.
;(function() {
	var fr = document.documentElement.lang !== 'en'
	var nombre = document.getElementById('nombre'), legende = document.getElementById('legende')
	function absent() {
		legende.textContent = fr ? "Le nombre de visites n'est pas disponible pour le moment." : 'The number of visits is not available right now.'
	}
	fetch('https://eloe-software.goatcounter.com/counter/TOTAL.json')
		.then(function(r) { return r.ok ? r.json() : null })
		.then(function(d) {
			var n = d ? parseInt(String(d.count).replace(/\D/g, ''), 10) : NaN
			if (isNaN(n)) return absent()
			nombre.textContent = n.toLocaleString(fr ? 'fr-FR' : 'en-GB')
			legende.textContent = fr ? (n > 1 ? 'visites depuis janvier 2027' : 'visite depuis janvier 2027') : (n === 1 ? 'visit since January 2027' : 'visits since January 2027')
		})
		.catch(absent)
})()

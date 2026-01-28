
		let song = document.querySelector(`.mysong`);
		let list = document.querySelector(`.list`);
		let timer = [];

		let arr = [
			`<p>Your morning eyes,</p>`,//0
			`<p>I could stare like watching stars</p>`,//1
			`<p>I could walk you by, and I'll tell without a thought</p>`,//2
			`<p>-</p>`,//3
			`<p>You'd be mine, would you mind</p>`,//4
			`<p>If I took your hand tonight?</p>`,//5
			`<p>-</p>`,//6
			`<p>Know you're all that I want this life</p>`,//7
			`<p>-</p>`,//8
			`<p>-</p>`,//9
			`<p>-</p>`,//10
			`<p>I'll imagine we fell in love</p>`,//11
			`<p>I'll nap undermoonlight skies with you</p>`,//12
			`<p>I think I'll picture us,you with the waves</p>`,//13
			`<p>The ocean's colours on your face</p>`,//14
			`<p>I'll leave my heart with your air So let me fly with you</p>`,//15
			`<p>Will you bo forever with me?</p>`//16
		];

		let delay = [
		0,3000,4000,4800,1800,4300,2800,500,6900,100,200,300,3000,3800,3500,3500,7500
		];

		function play() {
			
			timer.forEach(t => clearTimeout(t));
			timer = [];
			
			song.currentTime = 0;
			song.play();

			let a = 0;
			list.innerHTML = ``;

			arr.forEach((value, index) => {
				a += delay[index] || 0;

				let t = setTimeout(() => {
					const p = document.createElement(`p`);
					p.innerHTML = value.replace(/<\/?p>/g, ``);
					list.appendChild(p);
				}, a);

				timer.push(t);
			});
			a = 0;
		}

	
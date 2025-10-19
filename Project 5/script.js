   const button = document.getElementById("btn");

      button.addEventListener("click", () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        btn.style.backgroundColor = `rgb(${r},${g},${b})`;
      });
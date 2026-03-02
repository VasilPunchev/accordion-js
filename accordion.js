async function solution() {
    const mainRef = document.getElementById('main');
    const baseURL = 'http://localhost:3030/jsonstore/advanced/articles/list';

    const res = await fetch(baseURL);

    const data = await res.json();
    data.forEach(article => {
        const accordion = document.createElement('div');
        accordion.className = 'accordion';
         const head = document.createElement('div');
         head.className = 'head';

        const span = document.createElement('span');
        span.textContent = article.title;

       const button = document.createElement('button');
       button.className = 'button';
       button.id = article._id;
       button.textContent = 'More';

         head.appendChild(span);
          head.appendChild(button);

        const extra = document.createElement('div');
          extra.className = 'extra';
         extra.style.display = 'none';

         const p = document.createElement('p');

            button.addEventListener('click',async ()=>{
        if (button.textContent === 'More') {
            if(p.textContent === ''){
            const detailsUrl = `http://localhost:3030/jsonstore/advanced/articles/details/${article._id}`;
            const res = await fetch(detailsUrl);
            const details = await res.json();
            p.textContent = details.content;
        }

            extra.style.display = 'block';
            button.textContent = 'Less';

        }else {
            extra.style.display = 'none';
            button.textContent = 'More';
        }
       });
         extra.appendChild(p);

        accordion.appendChild(head);
        accordion.appendChild(extra);
        mainRef.appendChild(accordion);


     });


}
solution();
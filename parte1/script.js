const tasks = ['Task #1','Task #2','Task #3','Task #4','Task #5','Task #6',]
const texts = ['Creare i post-it','Cololarli', 'Affiancarli', 'Spaziarrli', 'Ombreggiarli', 'Ruotarli', 'Animarli', 'Testarli']

const bacheca = document.querySelector('main')

const createPostIt(){
    for(let i=0, i < tasks.length; i++)
        const postIt = document.createElement('div')
        postIt.classList.add('post-it')
        
}
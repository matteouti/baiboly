const $ = (id) => document.getElementById(id);
let manifest = null, currentBook = null, currentChapter = 1, fontSize = 18;
const bookList = $('bookList');

async function init(){
  try{
    const response = await fetch('data/books.json');
    if(!response.ok) throw new Error('Tsy hita ny data/books.json');
    manifest = await response.json();
    renderBookList();
    const firstBook = manifest.testaments[0].books.find(b => b.id === 'amosa') || manifest.testaments[0].books[0];
    await selectBook(firstBook);
  }catch(error){
    bookList.innerHTML = `<p class="muted">Tsy afaka mamaky ny rakitra JSON. Sokafy amin'ny Live Server na localhost ny projet.</p>`;
    $('reader').innerHTML = `<p class="muted">${error.message}</p>`;
  }
}
function renderBookList(filter=''){
  bookList.innerHTML='';
  manifest.testaments.forEach(testament=>{
    const books=testament.books.filter(b=>b.name.toLowerCase().includes(filter.toLowerCase()));
    if(!books.length)return;
    const heading=document.createElement('div'); heading.className='testament-title'; heading.textContent=testament.name.toUpperCase(); bookList.appendChild(heading);
    books.forEach((book,index)=>{
      const button=document.createElement('button'); button.className='book-btn'+(currentBook?.id===book.id?' active':'');
      button.innerHTML=`<span class="book-number">${String(index+1).padStart(2,'0')}</span><span></span>`;
      button.lastElementChild.textContent=book.name;
      button.addEventListener('click',()=>{selectBook(book);$('sidebar').classList.remove('open');});
      bookList.appendChild(button);
    });
  });
}
async function selectBook(book){
  currentBook=book; currentChapter=1; renderBookList($('bookSearch').value);
  $('currentBookLabel').textContent=book.name;
  try{
    const response=await fetch(book.file);
    if(!response.ok) throw new Error(`Tsy mbola misy ny rakitra ${book.file}`);
    const data=await response.json();
    currentBook.data=data;
    const chapters=Object.keys(data).filter(k=>/^\d+$/.test(k)).sort((a,b)=>Number(a)-Number(b));
    if(!chapters.length) throw new Error('Mbola tsy nampidirina ny toko amin’ity boky ity.');
    currentBook.chapters=chapters;
    currentChapter=Number(chapters[0]);
    renderChapter();
  }catch(error){
    $('chapterTitle').textContent=book.name;
    $('chapterSelect').innerHTML='';
    $('reader').innerHTML=`<p class="muted">${error.message}. Ampidiro ao amin’ny JSON ny toko sy ny andininy.</p>`;
    $('chapterCounter').textContent='Tsy misy toko';
    $('prevChapter').disabled=true;$('nextChapter').disabled=true;
  }
}
function renderChapter(){
  const chapter=currentBook.data[String(currentChapter)]||{};
  const verses=Object.entries(chapter).filter(([k])=>/^\d+$/.test(k)).sort((a,b)=>Number(a[0])-Number(b[0]));
  $('chapterTitle').innerHTML='';
  $('chapterTitle').append(document.createTextNode(currentBook.name+' '));
  const num=document.createElement('span');num.textContent=currentChapter;$('chapterTitle').append(num);
  $('currentBookLabel').textContent=currentBook.name;
  $('reader').innerHTML='';
  verses.forEach(([number,text])=>{
    const p=document.createElement('p');p.className='verse';
    const n=document.createElement('sup');n.className='verse-number';n.textContent=number;
    p.append(n,document.createTextNode(text));$('reader').appendChild(p);
  });
  $('reader').style.fontSize=fontSize+'px';
  $('chapterSelect').innerHTML='';
  currentBook.chapters.forEach(ch=>{
    const option=document.createElement('option');option.value=ch;option.textContent=ch;option.selected=Number(ch)===currentChapter;$('chapterSelect').appendChild(option);
  });
  const idx=currentBook.chapters.indexOf(String(currentChapter));
  $('prevChapter').disabled=idx<=0;$('nextChapter').disabled=idx===currentBook.chapters.length-1;
  $('chapterCounter').textContent=`Toko ${currentChapter} / ${currentBook.chapters.length}`;
}
function moveChapter(direction){
  const index=currentBook.chapters.indexOf(String(currentChapter));
  const next=currentBook.chapters[index+direction];
  if(next){currentChapter=Number(next);renderChapter();window.scrollTo({top:0,behavior:'smooth'});}
}
$('bookSearch').addEventListener('input',e=>renderBookList(e.target.value));
$('chapterSelect').addEventListener('change',e=>{currentChapter=Number(e.target.value);renderChapter();});
$('prevChapter').addEventListener('click',()=>moveChapter(-1));
$('nextChapter').addEventListener('click',()=>moveChapter(1));
$('fontDown').addEventListener('click',()=>{fontSize=Math.max(14,fontSize-1);$('reader').style.fontSize=fontSize+'px';});
$('fontUp').addEventListener('click',()=>{fontSize=Math.min(26,fontSize+1);$('reader').style.fontSize=fontSize+'px';});
$('themeToggle').addEventListener('click',()=>{document.body.classList.toggle('dark');$('themeToggle').textContent=document.body.classList.contains('dark')?'☀':'☾';});
$('menuToggle').addEventListener('click',()=>$('sidebar').classList.toggle('open'));


// Chargement du thème
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'light') {
    document.body.classList.remove('dark');
    $('themeToggle').textContent = '☾';
} else {
    document.body.classList.add('dark');
    $('themeToggle').textContent = '☀';
}

$('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');

    $('themeToggle').textContent = isDark ? '☀' : '☾';

    localStorage.setItem(
        'theme',
        isDark ? 'dark' : 'light'
    );
});
if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker.register("/sw.js")
      .then(() => {
        console.log("PWA active");
      })
      .catch(error => {
        console.error(error);
      });

  });

}
init();

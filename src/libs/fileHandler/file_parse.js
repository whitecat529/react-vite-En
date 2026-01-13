import unpackPackFile from '../pack/unpack'

export async function file_parse(file){
  const arrayBuffer = await file.arrayBuffer()
  let files = unpackPackFile(arrayBuffer)
  files = files.map(f => {
      return new File([f.data], f.name, {
          type: f.type || "application/octet-stream",
          lastModified: Date.now(),
      });
  });
  const jsonFile = files.find(f => f.name=="data.json");
  if (!jsonFile) {
    throw new Error('缺少 data.json 文件');
  }
  const text = await jsonFile.text();   // 直接读取文本内容
  const book = JSON.parse(text);

  // 3️⃣ 找出 cover.png 和 texts.srt 文件
  const coverFile = files.find(f => f.name.includes('cover'));
  if(coverFile) book.cover = coverFile

  const srtFile = files.find(f => f.name.includes("texts"));

  if(srtFile){
    const texts = await srtFile.text()



    book.texts = split_text(texts).map((item,i)=>{
      item.index = i
      return item
    })
    const chapters = build_chapters(book.texts)
    book.chapters = chapters
  }

  const audioFile = files.find(f=>f.name.includes('audio'))
  let audio = {}
  if(audioFile) {
   audio = {id:book.id,audio:audioFile}
  }

  if(audio) return {book,audio}
}
function split_text(srtText) {

  let arr = srtText.replace(/\r\n/img,"\n")
                  .replace(/\n{1,}$/ig,"")
                  .split("\n\n")
                  .map((sub)=>{
                    let [_,b,...text] = sub.split("\n")

                    const [start,end] = b.split("-->").map((item)=>{
                      const time = item.trim()
                      return s2t(time)
                    })
                    text = text.join("\n")
                    return {start,end,text}
                  })
  return arr
}
function s2t(srtTime) {
  const [hms, ms] = srtTime.split(',');
  const [h, m, s] = hms.split(':').map(Number);

  return h * 3600 + m * 60 + s + Number(ms) / 1000;
}
function build_chapters(texts){

  let chapters = texts.filter(({text})=> /^chapter/i.test(text))
  return  chapters.map(({index},i)=>{
            const end = i == chapters.length-1?texts.length-1:chapters[i+1].index - 1
            return {index:i+1,start:index,end}
          })
}

function encode() {
    const file=document.getElementById('cover').files[0];
    const msg=document.getElementById('msg').value;
    if(!file||!msg){alert("Select image & enter message");return;}

    const reader=new FileReader();
    reader.onload=e=>{
        const img=new Image();
        img.src=e.target.result;
        img.onload=()=>{
            const c=document.createElement('canvas');
            c.width=img.width;c.height=img.height;
            const ctx=c.getContext('2d');
            ctx.drawImage(img,0,0);
            const d=ctx.getImageData(0,0,c.width,c.height);
            const data=d.data;

            const bin=msg.split('').map(ch=>ch.charCodeAt(0).toString(2).padStart(8,'0')).join('')+"00000000";

            for(let i=0;i<bin.length;i++){
                data[i]=(data[i]&0xFE)|parseInt(bin[i]);
            }

            ctx.putImageData(d,0,0);
            const url=c.toDataURL("image/png");
            const dl=document.getElementById('downloadLink');
            dl.href=url;dl.download="stego.png";dl.style.display="block";dl.innerText="Download Stego Image";
        };
    };
    reader.readAsDataURL(file);
}

function decode() {
    const file=document.getElementById('stego').files[0];
    if(!file){alert("Select stego image");return;}
    const reader=new FileReader();
    reader.onload=e=>{
        const img=new Image();
        img.src=e.target.result;
        img.onload=()=>{
            const c=document.createElement('canvas');
            c.width=img.width;c.height=img.height;
            const ctx=c.getContext('2d');
            ctx.drawImage(img,0,0);
            const data=ctx.getImageData(0,0,c.width,c.height).data;

            let bits="";
            for(let i=0;i<data.length;i++){bits+=(data[i]&1).toString();}

            let chars=[];
            for(let i=0;i<bits.length;i+=8){
                const byte=bits.substring(i,i+8);
                if(byte==="00000000")break;
                chars.push(String.fromCharCode(parseInt(byte,2)));
            }

            document.getElementById('output').innerText=chars.join('');
        };
    };
    reader.readAsDataURL(file);
}

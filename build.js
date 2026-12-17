const fs=require('fs')
fs.writeFileSync('ALI_Demo.html',fs.readFileSync('index.html','utf8').replace(/<script src="(\w+.js)"><\/script>/g,(_,name)=>'<script>'+fs.readFileSync(name,'utf8')+'</script>'))

let input = document.querySelector('.bar')
let serach = document.querySelector('.serach')
let profile = document.querySelector('.profile')

function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`)
    .then((raw)=>{
        if(!raw.ok){
            throw new Error('User not found')
        }

        return raw.json()
    })
}

function decorateProfileData(detiles){

    console.log(detiles)

    let data = `
        <div class="bg-black/20 rounded-3xl p-6 border border-white/10 text-center">
          <img 
            src="${detiles.avatar_url}" 
            alt="GitHub Avatar"
            class="w-40 h-40 rounded-full mx-auto border-4 border-blue-500 shadow-xl object-cover"
          />

          <h2 class="text-2xl font-bold mt-5">${detiles.name || 'No Name'}</h2>
          <p class="text-blue-400">@${detiles.login}</p>

          <a 
            href="${detiles.html_url}"
            target="_blank"
            class="inline-block w-full mt-6 px-5 py-3 rounded-xl bg-white text-black font-semibold hover:bg-slate-200 transition"
          >
            View GitHub
          </a>
        </div>

        <div>
          <div class="bg-black/20 border border-white/10 rounded-3xl p-6">
            <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h3 class="text-3xl font-bold">${detiles.name || detiles.login}</h3>
                <p class="text-slate-400 mt-1">GitHub Username: @${detiles.login}</p>
              </div>

              <span class="px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-sm font-semibold">
                ${detiles.type}
              </span>
            </div>

            <p class="text-slate-300 mt-6 leading-relaxed">
              ${detiles.bio || 'No bio available for this profile.'}
            </p>

            <div class="grid grid-cols-3 gap-4 mt-8">
              <div class="bg-white/10 rounded-2xl p-5 text-center">
                <h4 class="text-3xl font-bold">${detiles.public_repos}</h4>
                <p class="text-slate-400 text-sm mt-1">Repositories</p>
              </div>

              <div class="bg-white/10 rounded-2xl p-5 text-center">
                <h4 class="text-3xl font-bold">${detiles.followers}</h4>
                <p class="text-slate-400 text-sm mt-1">Followers</p>
              </div>

              <div class="bg-white/10 rounded-2xl p-5 text-center">
                <h4 class="text-3xl font-bold">${detiles.following}</h4>
                <p class="text-slate-400 text-sm mt-1">Following</p>
              </div>
            </div>
          </div>

          <div class="grid md:grid-cols-2 gap-4 mt-6">
            <div class="bg-black/20 border border-white/10 rounded-2xl p-5">
              <p class="text-slate-500 text-sm">Location</p>
              <h4 class="font-semibold mt-1">${detiles.location || 'Not available'}</h4>
            </div>

            <div class="bg-black/20 border border-white/10 rounded-2xl p-5">
              <p class="text-slate-500 text-sm">Company</p>
              <h4 class="font-semibold mt-1">${detiles.company || 'Not available'}</h4>
            </div>

            <div class="bg-black/20 border border-white/10 rounded-2xl p-5">
              <p class="text-slate-500 text-sm">Blog</p>
              <h4 class="font-semibold mt-1">${detiles.blog || 'Not available'}</h4>
            </div>

            <div class="bg-black/20 border border-white/10 rounded-2xl p-5">
              <p class="text-slate-500 text-sm">Account Type</p>
              <h4 class="font-semibold mt-1">${detiles.type}</h4>
            </div>
          </div>
        </div>
    `

    profile.innerHTML = data
}

serach.addEventListener('click',()=>{
    let bar = input.value.trim()

    if(bar.length > 0){
       getProfileData(bar)
       .then((data)=>{
            decorateProfileData(data)
       })
       .catch(()=>{
            alert('User not found')
       })
    }else{
        alert("plz input")
    }
})
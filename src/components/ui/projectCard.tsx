
export default function ProjectCard() {
    return (
        <div className="project-cardF 
        relative 
        w-full 
        h-[26rem] 
        flex flex-col items-center
        rounded-2xl
        bg-zinc-800
  overflow-hidden
  shrink-0
  p-2 px-3 pb-3
  text-left
  text-xs
  text-orange-400
  font-[Geist]
" >
            <div className="content   w-full
  max-w-full
  flex flex-col
  items-start
  gap-6">
                <img className="card-image-icon
                  w-full
  h-[11.188rem]
  rounded-xl
  object-cover
  shrink-0
  overflow-hidden
  " alt="" />

                <div className="projectinfo   flex flex-col
  items-start
  gap-2">
                    <div className="tags">
                        <div className="project-tag">
                            <div className="project-tag2  flex items-center justify-center
  rounded-md
  bg-amber-700
  px-1.5 py-0.5">
                                <div className="tag">🎨 Figma Projects</div>
                            </div>
                        </div>
                    </div>
                    <div className="info   w-full
  flex flex-col
  items-start
  gap-6
  text-xl
  text-white">
                        <div className="textcontent   w-full
  flex flex-col
  items-start
  gap-3">
                            <div className="title">Electric State Store</div>
                            <div className="description-text-can   text-xs
  text-zinc-400
  leading-4
  font-medium
  line-clamp-4
  min-h-16
  max-h-16">Loja virtual para atender o jogo Electric State, do Roblox.</div>
                        </div>
                        <div className="buttons   flex items-center
  gap-2
  text-sm
  text-zinc-200">
                            <div className="button  flex items-center justify-center
  gap-1
  rounded-lg
  bg-zinc-700
  border border-zinc-600
  px-4 py-2">
                                <img className="github-icon" alt="" />

                                <div className="tag">github</div>
                            </div>
                            <div className="button3  flex items-center justify-center
  rounded-lg
  bg-zinc-800
  border border-zinc-600
  px-4 py-2
  text-zinc-500">
                                <div className="tag">go to the project</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}



import { FlexCol } from "~/components/FlexCol"
import { Hero } from "~/components/Hero"
// pt-16 pb-4 px-40
export const Portfolio = () => {
  return (
    <main className="flex items-center justify-center pt-16 pb-4 px-[2vw]">
      <FlexCol className="w-[100%]">
        <div className="w-[60%]">
          <Hero />
        </div>
        <h1 className="w-full mt-10 text-center text-[5vw] tracking-[1vw] whitespace-nowrap">STEVEN MANCINE</h1>
        <h2 className="w-full text-center font-light text-[2.5vw] tracking-[.8vw] whitespace-nowrap"> FULL STACK DEVELOPER</h2>
        <div className="w-[80%] mt-10">
          <p>Welcome, I am an application and web developer specializing in full stack engineering. I work to bring creative and inovative solutions software design</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo minima animi nesciunt, debitis sed sequi maxime unde excepturi ratione. Quos neque incidunt dolores inventore, nihil provident delectus rem sed accusamus voluptate temporibus nam possimus ut officiis nesciunt recusandae earum excepturi! Distinctio dolorum perspiciatis ducimus enim repellendus officiis cum harum similique, eos odit, velit nobis, autem unde numquam consequatur facilis aliquid perferendis nisi voluptate maxime iusto illo nemo et ipsum! Vero mollitia magnam neque enim molestiae ab, iste suscipit, veniam expedita, recusandae modi assumenda distinctio qui quod! Blanditiis veniam a quis nostrum aperiam iusto, reiciendis, veritatis, ea asperiores inventore officia ipsa.</p>
          <h2 className="mt-15">
            Tech Stack
          </h2>
          <ul>
            <li><strong>Languages: </strong> TypeScript (Primary), SQL, HTML, CSS, Rust, Java, Go</li>
            <li><strong>DevOps/Cloud: </strong>AWS, Kubernetes, Docker, Terraform, CI/CD Pipelines (Gitlab)</li>
            <li><strong>Frameworks: </strong> React, Remix, Next, Prisma, Node, Kotlin</li>
          </ul>
          <p className="font-bonkus font-thin">Thin</p>
          <p className="font-bonkus font-light">Light</p>
          <p className="font-bonkus font-normal">Regular</p>
          <p className="font-bonkus font-medium">Medium</p>
          <p className="font-bonkus font-bold">Bold</p>
          <p className="font-bonkus font-black">Black</p>
        </div>
      </FlexCol>

    </main >
  )
}
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
// @ts-ignore
import script from "./scripts/comments.inline"

type Options = {
  provider: "giscus"
  options: {
    repo: `${string}/${string}`
    repoId: string
    category: string
    categoryId: string
    themeUrl?: string
    lightTheme?: string
    darkTheme?: string
    mapping?: "url" | "title" | "og:title" | "specific" | "number" | "pathname"
    strict?: boolean
    reactionsEnabled?: boolean
    inputPosition?: "top" | "bottom"
    lang?: string
  }
}

function boolToStringBool(b: boolean): string {
  return b ? "1" : "0"
}

export default ((opts: Options) => {
  const Comments: QuartzComponent = ({ displayClass, fileData, cfg }: QuartzComponentProps) => {
    // check if comments should be displayed according to frontmatter
    const disableComment: boolean =
      typeof fileData.frontmatter?.comments !== "undefined" &&
      (!fileData.frontmatter?.comments || fileData.frontmatter?.comments === "false")
    if (disableComment) {
      return <></>
    }

    return (
      // <div
      //   class={classNames(displayClass, "giscus")}
      //   data-repo={opts.options.repo}
      //   data-repo-id={opts.options.repoId}
      //   data-category={opts.options.category}
      //   data-category-id={opts.options.categoryId}
      //   data-mapping={opts.options.mapping ?? "url"}
      //   data-strict={boolToStringBool(opts.options.strict ?? true)}
      //   data-reactions-enabled={boolToStringBool(opts.options.reactionsEnabled ?? true)}
      //   data-input-position={opts.options.inputPosition ?? "bottom"}
      //   data-light-theme={opts.options.lightTheme ?? "preferred_color_scheme"}
      //   data-dark-theme={opts.options.darkTheme ?? "preferred_color_scheme"}
      //   data-theme-url={
      //     opts.options.themeUrl ?? `https://${cfg.baseUrl ?? "example.com"}/static/giscus`
      //   }
      //   data-lang={opts.options.lang ?? "en"}
      // ></div>

      <script src="https://giscus.app/client.js"
        data-repo="x-sushant-x/discussions"
        data-repo-id="R_kgDOQRq7Ug"
        data-category="General"
        data-category-id="DIC_kwDOQRq7Us4CxkjN"
        data-mapping="url"
        data-strict="0"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="bottom"
        data-theme="transparent_dark"
        data-lang="en"
        crossorigin="anonymous"
        async>
      </script>
    )
  }

  Comments.afterDOMLoaded = script

  return Comments
}) satisfies QuartzComponentConstructor<Options>

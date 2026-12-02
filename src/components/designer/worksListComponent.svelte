<script>
  import WorksListImgComponent from "./worksListImgComponent.svelte"
  import {onMount} from "svelte"
  import { lazyImage } from "../../helper";
  import { CASE_DETAIL } from "../../constans/routePaths.svelte";
  export let works

  onMount(()=>{
        lazyImage()
    })
</script>

<div class="works-list-wrapper safe-area">
    {#each works as item (item.id)}
        <div class="works-list-block">
            <WorksListImgComponent item={item}/>
            <div class="text-item">
                {#if item.tag}<span class="tag-item">{item.tag}</span>{/if}
                <h2>{item.title}</h2>
                {#if item.subtitle}<span class="subtitle-item">{item.subtitle}</span>{/if}
                {#if item.meta}<span class="year-item">{item.meta}</span>{/if}
                {#each item.desc as paragraph}
                    <p>{paragraph}</p>
                {/each}
                {#if item.credits && item.credits.length}
                    <div class="credit-block">
                        {#each item.credits as credit}
                            <div class="credit-item"><strong>{credit.label}:</strong> {credit.value}</div>
                        {/each}
                    </div>
                {/if}
                {#if item.case_link}
                    <a class="view-case-link" href={CASE_DETAIL.replace(":detail", item.case_link)}>
                        <svg width="34" height="2" viewBox="0 0 34 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="34" height="2" fill="black"/>
                        </svg>
                        view case
                    </a>
                {/if}
            </div>
        </div>
    {/each}
</div>

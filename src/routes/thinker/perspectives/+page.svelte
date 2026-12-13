<script>
    import {onMount} from "svelte"
    import { lazyImage } from "../../../helper";
    import ThinkerSubMenuComponent from "../../../components/thinker/thinkerSubMenuComponent.svelte";
    import ThinkerImgItem from "../../../components/thinker/articleImgItem.svelte";
    export let thinkerData = $$props && $$props.data ? $$props.data.thinkerData : {}
    onMount(()=>{
        lazyImage()
    })
</script>

<svelte:head>
    <title>Erdem Akan | Perspectives</title>
    <meta name="description" content="Perspectives: a series of essays on design by Erdem Akan" />
</svelte:head>

<div class="nomad-root">
    <ThinkerSubMenuComponent/>
    <div class="nomad-wrapper">
        {#if thinkerData && thinkerData.perspectives}
            <div class="curated-intro">
                <div class="intro-title">{thinkerData.perspectives.series}</div>
                <p class="curated-note">{thinkerData.perspectives.note}</p>
            </div>
            {#each thinkerData.perspectives.items as item, i}
                <div class="nomad-content-container with-image">
                    <div class="nomad-left-block">
                        <div class="index-text">{String(i + 1).padStart(2, "0")}</div>
                        <div class="title-text">{item.title}</div>
                    </div>
                    <div class="nomad-img-block">
                        <ThinkerImgItem item={item}/>
                    </div>
                    <div class="nomad-right-block">
                        <div class="exhibition-title">{item.title}</div>
                        <p>{item.description}</p>
                        {#if item.link}
                            <a class="view-case-link" target="_blank" rel="noreferrer" href={item.link}>
                                <svg width="34" height="2" viewBox="0 0 34 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="34" height="2" fill="black"/>
                                </svg>
                                read more
                            </a>
                        {/if}
                    </div>
                </div>
            {/each}
        {/if}
    </div>
</div>

<script>
    import ThinkerSubMenuComponent from "../../../components/thinker/thinkerSubMenuComponent.svelte";
    export let thinkerData = $$props && $$props.data ? $$props.data.thinkerData : {}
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
                <div class="nomad-content-container">
                    <div class="nomad-left-block">
                        <div class="index-text">{String(i + 1).padStart(2, "0")}</div>
                    </div>
                    <div class="nomad-right-block">
                        <div class="exhibition-title">{item.title}</div>
                        <p>{item.description}</p>
                    </div>
                </div>
            {/each}
        {/if}
    </div>
</div>

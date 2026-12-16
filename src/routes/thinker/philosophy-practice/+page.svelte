<script>
    import ThinkerSubMenuComponent from "../../../components/thinker/thinkerSubMenuComponent.svelte";
    export let thinkerData = $$props && $$props.data ? $$props.data.thinkerData : {}
</script>

<svelte:head>
    <title>Erdem Akan | Philosophy &amp; Practice</title>
    <meta name="description" content="Philosophy and practice of Erdem Akan" />
</svelte:head>

<div class="nomad-root">
    <ThinkerSubMenuComponent/>
    <div class="nomad-wrapper">
        {#if thinkerData && thinkerData.philosophy}
            {#each thinkerData.philosophy.sections as section}
                <div class="nomad-content-container">
                    <div class="nomad-left-block">
                        <div class="title-text philosophy-title">
                            {#if section.left_label}
                                {section.left_label.split(" ")[0]}<br />{section.left_label.split(" ").slice(1).join(" ")}
                            {:else}
                                {section.label}
                            {/if}
                        </div>
                    </div>
                    <div class="nomad-right-block">
                        <div class="exhibition-title">{section.label}</div>
                        <p class="subtitle">{section.title}</p>
                        {#if section.paragraphs}
                            {#each section.paragraphs as paragraph}
                                <p>{paragraph}</p>
                            {/each}
                        {/if}
                        {#if section.blocks}
                            {#each section.blocks as block}
                                <div class="detail-block">
                                    <div class="detail-label">{block.period}</div>
                                    <p class="subtitle block-heading">{block.heading}</p>
                                    {#each block.paragraphs as paragraph}
                                        <p>{paragraph}</p>
                                    {/each}
                                </div>
                            {/each}
                        {/if}
                    </div>
                </div>
            {/each}
        {/if}
    </div>
</div>

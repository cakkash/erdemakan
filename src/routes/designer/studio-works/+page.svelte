<script>
    import DesignerWorksComponent from "../../../components/designer/designerWorksComponent.svelte"
    import DesignerSubMenuComponent from "../../../components/designer/designerSubMenuComponent.svelte"

    export let designerData = $$props && $$props.data ?  $$props.data.designerData: {}
</script>

<svelte:head>
    <title>Erdem Akan | Studio Works</title>
    <meta name="description" content="Studio works by Erdem Akan" />
</svelte:head>


<div class="designer-root works-list-root">
    <DesignerSubMenuComponent/>
     <div class="designer-wrapper safe-area">
        <DesignerWorksComponent works={designerData.studio_works}/>
     </div>
</div>

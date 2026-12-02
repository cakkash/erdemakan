<script>
    import {page} from "$app/stores"
    import DesignerSubMenuComponent from "../../../components/designer/designerSubMenuComponent.svelte"
    import CaseStudiesComponent from "../../../components/designer/caseStudiesComponent.svelte"
    export let designerData = $$props && $$props.data ?  $$props.data.designerData: {}
</script>

<svelte:head>
    <title>Erdem Akan | Case studies</title>
    <meta name="description" content="Case studies Page" />
</svelte:head>

<div class="case-studies-root">
    <DesignerSubMenuComponent/>
   <div class="case-studies-wrapper safe-area">
         
        <CaseStudiesComponent {...designerData}/>
   </div>
</div>
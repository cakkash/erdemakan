<script>
    import {page} from "$app/stores"
    import {DESIGNER_COMMISSIONED, DESIGNER_STUDIO, CASE_STUDIES} from "../../constans/routePaths.svelte"
</script>

<div class="sub-menu-block">
    <h1 class="secret-title">The designer</h1>
    <a href={DESIGNER_COMMISSIONED} class={`${$page.url.pathname === DESIGNER_COMMISSIONED ? "active":""}`}>Commissioned Works</a>
    <a href={DESIGNER_STUDIO} class={`${$page.url.pathname === DESIGNER_STUDIO ? "active":""}`}>Studio Works</a>
    <a href={CASE_STUDIES} class={`${$page.url.pathname === CASE_STUDIES ? "active":""}`}>Case Studies</a>
</div>

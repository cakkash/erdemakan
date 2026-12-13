<script>
    import {page} from "$app/stores"
    import {THINKER_PHILOSOPHY, THINKER_PERSPECTIVES, THINKER_STORIES} from "../../constans/routePaths.svelte"
</script>

<div class="sub-menu-block">
    <h1 class="secret-title">The thinker</h1>
    <a href={THINKER_PHILOSOPHY} class={`${$page.url.pathname === THINKER_PHILOSOPHY ? "active":""}`}>Philosophy &amp; Practice</a>
    <a href={THINKER_PERSPECTIVES} class={`${$page.url.pathname === THINKER_PERSPECTIVES ? "active":""}`}>Perspectives</a>
    <a href={THINKER_STORIES} class={`${$page.url.pathname === THINKER_STORIES ? "active":""}`}>Stories</a>
</div>

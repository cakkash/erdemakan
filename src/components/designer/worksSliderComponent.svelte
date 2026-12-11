<script>
    import LazyImageComponent from "../home/lazyImageComponent.svelte"
    import workImages from "virtual:works-images"
    export let item

    // Klasörde bulunan görseller (en fazla 5) vite-plugins/worksImages.js tarafından otomatik bulunur.
    // 1. görsel works-img.jpg, diğerleri works-img-2.jpg ... works-img-5.jpg
    const withIndex = (path, n) => {
        if (n === 1) return path
        const dot = path.lastIndexOf(".")
        return `${path.substring(0, dot)}-${n}${path.substring(dot)}`
    }
    const base = (path) => path.substring(0, path.lastIndexOf("."))

    $: folder = item.img.substring(0, item.img.lastIndexOf("/"))
    $: found = workImages[folder] && workImages[folder].length ? workImages[folder] : [1]
    $: slides = found.map((n) => ({
        img: withIndex(item.img, n),
        img_mobile: withIndex(item.img_mobile, n)
    }))
    $: count = slides.length

    let index = 0
    let reached = 0          // en ileri gösterilen slayt; bir sonrakini önceden yükleriz
    let loaded = {}

    const go = (step) => {
        index = Math.min(count - 1, Math.max(0, index + step))
        reached = Math.max(reached, index)
    }

    // Görselin yüklendiğini takip eder. Sayfa sunucudan hazır geldiği için görsel,
    // Svelte devreye girmeden önce yüklenmiş olabilir; bu yüzden "complete" durumuna da bakılır.
    const track = (node, i) => {
        const done = () => { loaded[i] = true }
        if (node.complete) done()
        node.addEventListener("load", done)
        node.addEventListener("error", done)
        return {
            destroy() {
                node.removeEventListener("load", done)
                node.removeEventListener("error", done)
            }
        }
    }

    // dokunmatik kaydırma
    let startX = null
    let startY = null
    const onTouchStart = (e) => {
        startX = e.changedTouches[0].clientX
        startY = e.changedTouches[0].clientY
    }
    const onTouchEnd = (e) => {
        if (startX === null) return
        const dx = e.changedTouches[0].clientX - startX
        const dy = e.changedTouches[0].clientY - startY
        startX = null
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1)
    }
</script>

<div class="img-item works-slider" on:touchstart|passive={onTouchStart} on:touchend|passive={onTouchEnd}>
    <div class="slider-track" style={`transform: translateX(-${index * 100}%)`}>
        {#each slides as slide, i}
            <div class="slide">
                <picture>
                    {#if i <= reached + 1}
                        <source media="(max-width:640px)" srcSet={`${base(slide.img_mobile)}.webp 1x, ${base(slide.img_mobile)}_2x.webp 2x, ${base(slide.img_mobile)}_3x.webp 3x`} type="image/webp" />
                        <source media="(max-width:640px)" srcSet={`${base(slide.img_mobile)}.jpg 1x, ${base(slide.img_mobile)}_2x.jpg 2x, ${base(slide.img_mobile)}_3x.jpg 3x`} type="image/jpg" />
                        <source media="(min-width:641px)" srcSet={`${base(slide.img)}.webp 1x, ${base(slide.img)}_2x.webp 2x`} type="image/webp" />
                        <source media="(min-width:641px)" srcSet={`${base(slide.img)}.jpg 1x, ${base(slide.img)}_2x.jpg 2x`} type="image/jpg" />
                        <img
                            src={slide.img}
                            alt={item.alt}
                            use:track={i}
                        />
                    {/if}
                </picture>
                {#if !loaded[i]}
                    <LazyImageComponent/>
                {/if}
            </div>
        {/each}
    </div>
    {#if count > 1}
        {#if index > 0}
            <button type="button" class="slider-arr left" aria-label="Previous image" on:click={() => go(-1)}>
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 7H1M1 7L7 13M1 7L7 1" stroke="black"/>
                </svg>
            </button>
        {/if}
        {#if index < count - 1}
            <button type="button" class="slider-arr right" aria-label="Next image" on:click={() => go(1)}>
                <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 7H19M19 7L13 13M19 7L13 1" stroke="black"/>
                </svg>
            </button>
        {/if}
        <span class="slider-counter">{index + 1} / {count}</span>
    {/if}
</div>

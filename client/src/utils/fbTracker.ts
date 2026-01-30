export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID

export const pageview = () => {
	window.fbq('track', 'PageView')
}

export const event = (name: string, options = {}) => {
	if (typeof window !== "undefined" && typeof window.fbq === "function") {
        window.fbq("trackCustom", name, options);
    } else {
        console.warn("Facebook Pixel is not initialized");
    }
}

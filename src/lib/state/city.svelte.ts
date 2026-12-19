// null means "not loaded from storage yet". Consumers must not fetch until it is set.
export let city = $state<{ selectedCity: string | null }>({
	selectedCity: null
});

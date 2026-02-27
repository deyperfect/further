import { defineStore } from 'pinia';
import { reactive } from 'vue';

import api from '../api';

export const useGlobalStore = defineStore('global',() => {
	
	
	let user = reactive({
		token: localStorage.getItem('token'),
		email: null,
		isAdmin: null,
    id: null,
		isLoading: false
	})

	
	async function getUserDetails(token){
	  	
	  	if(!token) {
			user.token = null;
		  	user.email = null;
        	user.isAdmin = null;
        	return;
    	}

		user.isLoading = true;

        try {
	        let { data } = await api.get('/users/details');
	        console.log('🔍 API Response:', data);

	        user.token = token;

	        const userData = data.user || data;

	        user.email = userData.email || null;
	        user.isAdmin = userData.isAdmin || false;
          user.id = userData._id?.toString() || null;

	        console.log('✅ User store updated:', { email: user.email, isAdmin: user.isAdmin });
	    } catch (err) {
	        console.error('Failed to fetch user details', err);
	        user.email = null;
	        user.isAdmin = null;
	    } finally {
	        user.isLoading = false;
	    }

	}

	return {
		user,
		getUserDetails
	}
})
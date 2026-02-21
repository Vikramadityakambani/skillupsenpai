const BASE_URL = 'http://localhost:5000/api';

export const syncUser = async (user) => {
    if (!user) return null;

    const userData = {
        firebaseId: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL
    };

    try {
        const response = await fetch(`${BASE_URL}/users/sync`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            throw new Error('Failed to sync user');
        }

        return await response.json();
    } catch (error) {
        console.error('Error syncing user:', error);
        return null;
    }
};

export const getQuestions = async (topic) => {
    try {
        const response = await fetch(`${BASE_URL}/quiz/${topic}`);
        if (!response.ok) throw new Error('Failed to fetch questions');
        return await response.json();
    } catch (error) {
        console.error('Error fetching questions:', error);
        return [];
    }
};

export const saveQuizResult = async (userId, resultData) => {
    try {
        const response = await fetch(`${BASE_URL}/users/result`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, ...resultData }),
        });
        return await response.json();
    } catch (error) {
        console.error('Error saving quiz result:', error);
        return null;
    }
};

export const getUserProfile = async (firebaseId) => {
    try {
        const response = await fetch(`${BASE_URL}/users/${firebaseId}`);
        if (!response.ok) throw new Error('Failed to fetch user profile');
        return await response.json();
    } catch (error) {
        console.error('Error fetching user profile:', error);
        return null;
    }
};

export const getRoadmap = async (topic) => {
    try {
        const response = await fetch(`${BASE_URL}/roadmap/${topic}`);
        if (!response.ok) throw new Error('Failed to fetch roadmap');
        return await response.json();
    } catch (error) {
        console.error('Error fetching roadmap:', error);
        return null;
    }
};

export const toggleStepCompletion = async (userId, topic, stepTitle) => {
    try {
        const response = await fetch(`${BASE_URL}/users/toggle-step`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userId, topic, stepTitle }),
        });
        return await response.json();
    } catch (error) {
        console.error('Error toggling step completion:', error);
        return null;
    }
};

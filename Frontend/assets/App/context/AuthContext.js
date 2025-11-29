import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginLocal, loginFirebase, getProfile } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [userToken, setUserToken] = useState(null);
    const [userInfo, setUserInfo] = useState(null);

    // Fonction utilitaire pour sauvegarder la session
    const saveSession = async (token, uid, profile = null) => {
        try {
            setUserToken(token);
            await AsyncStorage.setItem('userToken', token);
            await AsyncStorage.setItem('userUid', uid);

            if (profile) {
                setUserInfo(profile);
                await AsyncStorage.setItem('userInfo', JSON.stringify(profile));
            } else {
                // Si on n'a pas le profil, on va le chercher
                const fetchedProfile = await getProfile(uid);
                setUserInfo(fetchedProfile);
                await AsyncStorage.setItem('userInfo', JSON.stringify(fetchedProfile));
            }
        } catch (e) {
            console.log('Session Save Error', e);
        }
    };

    const login = async (token, uid) => {
        setIsLoading(true);
        await saveSession(token, uid);
        setIsLoading(false);
    };

    // --- NOUVELLE FONCTION POUR LE SOCIAL LOGIN ---
    const googleLogin = async (idToken) => {
        setIsLoading(true);
        try {
            // 1. On envoie le token Google au Backend Flask
            const response = await loginFirebase(idToken);
            
            // 2. Le backend renvoie token + uid + (optionnel) user info
            // Assure-toi que ton backend renvoie bien { token: "...", uid: "...", user: {...} }
            await saveSession(response.token, response.uid || response.user.id, response.user);
            
            return true; // Succès
        } catch (e) {
            console.log('Google Login Error', e);
            throw e; // On renvoie l'erreur pour l'afficher dans l'écran Login
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setIsLoading(true);
        setUserToken(null);
        setUserInfo(null);
        await AsyncStorage.removeItem('userToken');
        await AsyncStorage.removeItem('userUid');
        await AsyncStorage.removeItem('userInfo');
        setIsLoading(false);
    };

    const isLoggedIn = async () => {
        try {
            setIsLoading(true);
            let token = await AsyncStorage.getItem('userToken');
            let info = await AsyncStorage.getItem('userInfo');

            if (token) {
                setUserToken(token);
                if (info) setUserInfo(JSON.parse(info));
            }
        } catch (e) {
            console.log('isLoggedIn error', e);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        isLoggedIn();
    }, []);

    return (
        <AuthContext.Provider value={{ login, googleLogin, logout, isLoading, userToken, userInfo }}>
            {children}
        </AuthContext.Provider>
    );
};
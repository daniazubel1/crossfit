import React, { useState, useEffect } from 'react';
import { useCrossFit } from '../context/CrossFitContext';
import { useNavigate } from 'react-router-dom';

const ProfileForm = () => {
    const { state, updateProfile } = useCrossFit();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        height: '',
        weight: '',
        age: '',
        gender: 'male',
        experience: 'beginner'
    });

    useEffect(() => {
        if (state.profile.height) {
            setFormData(state.profile);
        }
    }, [state.profile]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateProfile(formData);
        navigate('/'); // Redirect to dashboard after save
    };

    return (
        <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-lg shadow-lg mt-10">
            <h2 className="text-2xl font-bold mb-6 text-center">Your Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Gender</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-primary"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Training Experience</label>
                    <select
                        name="experience"
                        value={formData.experience || 'beginner'}
                        onChange={handleChange}
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-primary"
                    >
                        <option value="novice">Less than 6 months</option>
                        <option value="beginner">6 months - 1 year</option>
                        <option value="intermediate">1 - 3 years</option>
                        <option value="advanced">3+ years</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Age</label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-primary"
                        placeholder="Years"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Height (cm)</label>
                    <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-primary"
                        placeholder="cm"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Weight (kg)</label>
                    <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        required
                        className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-white focus:outline-none focus:border-primary"
                        placeholder="kg"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200"
                >
                    Save Profile
                </button>
            </form>
        </div>
    );
};

export default ProfileForm;

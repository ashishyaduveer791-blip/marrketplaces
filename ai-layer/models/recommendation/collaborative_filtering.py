"""Collaborative Filtering Recommendation Model"""

import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

class CollaborativeFiltering:
    """Collaborative Filtering for product recommendations"""
    
    def __init__(self):
        self.user_item_matrix = None
        self.user_similarity = None
    
    def fit(self, user_item_matrix):
        """Train the model"""
        self.user_item_matrix = user_item_matrix
        self.user_similarity = cosine_similarity(user_item_matrix)
    
    def recommend(self, user_id, n_recommendations=5):
        """Generate recommendations for a user"""
        if self.user_similarity is None:
            return []
        
        # Get similar users
        similar_users_idx = np.argsort(self.user_similarity[user_id])[::-1][1:]
        
        # Recommend items from similar users
        recommendations = []
        for similar_user_idx in similar_users_idx:
            user_items = np.where(self.user_item_matrix[similar_user_idx] > 0)[0]
            recommendations.extend(user_items)
        
        return list(set(recommendations))[:n_recommendations]

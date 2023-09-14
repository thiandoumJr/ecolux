import React from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';


const MAX_RATING = 5;

const StarRating = ({ rating }) => {
  const filledStars = Math.floor(rating);
  const emptyStars = MAX_RATING - filledStars;
  const halfStars = rating - filledStars;

  const getStarColor = (index) => {
    if (index < filledStars) {
      return '#FFD700'; // gold color for filled stars
    } else if (index === filledStars && halfStars > 0) {
      return '#FFD700'; // gold color for half stars
    } else {
      return '#CCCCCC'; // gray color for empty stars
    }
  };

  return (
    <View style={styles.container}>
      {[...Array(filledStars)].map((_, index) => (
        <FontAwesome key={index} name="star" size={17} color={getStarColor(index)} style={{ marginHorizontal: 1 }}/>
      ))}
      {halfStars > 0 && (
        <FontAwesome name="star-half-full" size={17} color={getStarColor(filledStars)} style={{ marginHorizontal: 1 }}/>
      )}
      {[...Array(emptyStars)].map((_, index) => (
        <FontAwesome key={filledStars + index} name="star" size={17} color={getStarColor(filledStars + index + 1)} style={{ marginHorizontal: 1 }}/>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default StarRating;

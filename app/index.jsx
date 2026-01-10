import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

import leaf from "../assets/images/leaf.jpg";
import globe from "../assets/images/globe.jpg";

export default function index() {
  return (
    <View style={styles.container}>
      
      {/* Top Row */}
      <View style={styles.headerRow}>
        <View style={styles.logoRow}>
          <Image 
            source={leaf}
            style={styles.logo}
          />
          <Text style={styles.brandName}>GreenStride</Text>
        </View>

        <Text style={styles.skipText}>Skip</Text>
      </View>

      <Image 
        source={globe}
        style={styles.globe}
        resizeMode='cover'
      />

      <Text style={styles.title}>
        Planting Green,{'\n'}Growing Life
      </Text>

      <Text style={styles.subtitle}>
        Your investment is susceptible to greater vulnerability from external influences.
      </Text>

      <TouchableOpacity 
      style={styles.button}
      onPress={() => router.push("/signup")}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

      <Text style={styles.bottomLink} onPress={() => router.push("/login")}>Already have an account?</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 25,
    paddingTop: 50,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 35,
    height: 35,
    marginRight: 8,
  },

  brandName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },

  skipText: {
    fontSize: 16,
    color: '#7a7a7a',
  },

  globe: {
    width: '100%',
    height: 280,
    marginTop: 40,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 30,
    color: '#000',
    lineHeight: 40,
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    marginTop: 15,
  },

  button: {
    backgroundColor: 'rgba(29, 73, 27, 1)',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 40,
  },

  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffffff',
  },

  bottomLink: {
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
    marginTop: 20,
    textDecorationLine: 'underline',
  },
});
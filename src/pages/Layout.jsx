import React from 'react'
import Header from "../components/Header";
import Footer from "../components/Footer";
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Outlet } from 'react-router-dom';
import DynamicPage from './DynamicPage';

export default function Layout() {
  return (
    <>
      <Header/>
      <Outlet/>
      <Footer/>
    </>
  )
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './store/AppProvider';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './screens/Home';
import { Topics } from './screens/Topics';
import { TopicDetail } from './screens/TopicDetail';
import { OutlineBuilder } from './screens/OutlineBuilder';
import { Writing } from './screens/Writing';
import { CustomWrite } from './screens/CustomWrite';
import { Feedback } from './screens/Feedback';
import { Rewrite } from './screens/Rewrite';
import { SavedWritings } from './screens/SavedWritings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="topics" element={<Topics />} />
            <Route path="topics/:id" element={<TopicDetail />} />
            <Route path="outline/:id" element={<OutlineBuilder />} />
            <Route path="write" element={<Navigate to="/topics" replace />} />
            <Route path="write/:id" element={<Writing />} />
            <Route path="custom-write" element={<CustomWrite />} />
            <Route path="feedback/:id" element={<Feedback />} />
            <Route path="rewrite/:id" element={<Rewrite />} />
            <Route path="saved" element={<SavedWritings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

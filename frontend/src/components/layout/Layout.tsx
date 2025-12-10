import React, { PropsWithChildren } from 'react';
import Header from './Header';

const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="app-root">
      <Header />
      <main className="main">{children}</main>
    </div>
  );
};

export default Layout;

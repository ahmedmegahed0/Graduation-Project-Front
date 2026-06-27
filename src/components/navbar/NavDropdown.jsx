import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';

export default function NavDropdown({ isMobile, onCloseMenu, titleEn, titleAr, items }) {
    const [isOpen, setIsOpen] = useState(false);
    const { isRtl } = useThemeContext();
    const dropdownRef = useRef(null);
    const location = useLocation();

    // Check if any link in this dropdown is currently active
    const isActive = items.some(item => location.pathname === item.path);

    useEffect(() => {
        function handleClickOutside(event) {
            if (!isMobile && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isMobile]);

    useEffect(() => {
        if (!isMobile) setIsOpen(false);
    }, [location.pathname, isMobile]);

    if (isMobile) {
        return (
            <div className="flex flex-col">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors outline-none focus:outline-none ${isActive || isOpen
                            ? 'bg-primary/10 text-primary'
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                >
                    {isRtl ? titleAr : titleEn}
                    <span className={`material-symbols-outlined text-lg transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                        expand_more
                    </span>
                </button>
                {isOpen && (
                    <div className={`flex flex-col mt-1 space-y-1 ${isRtl ? 'pr-4 border-r-2 border-primary/20 mr-2' : 'pl-4 border-l-2 border-primary/20 ml-2'}`}>
                        {items.map(item => (
                            <React.Fragment key={item.path || item.labelEn}>
                                {item.subItems && item.subItems.length > 0 ? (
                                    <MobileNestedItem item={item} onCloseMenu={onCloseMenu} isRtl={isRtl} location={location} />
                                ) : (
                                    <Link
                                        to={item.path}
                                        onClick={() => {
                                            if (onCloseMenu) onCloseMenu();
                                        }}
                                        className={`px-4 py-2.5 rounded-lg text-sm transition-colors ${location.pathname === item.path
                                                ? 'text-primary font-bold bg-primary/5'
                                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary'
                                            }`}
                                    >
                                        {isRtl ? item.labelAr : item.labelEn}
                                    </Link>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="relative z-50" ref={dropdownRef} onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-1 text-sm font-bold transition-all hover:text-primary relative py-2 outline-none focus:outline-none ${isActive || isOpen
                        ? 'text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-t-full'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
            >
                {isRtl ? titleAr : titleEn}
                <span className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    expand_more
                </span>
            </button>

            {/* Dropdown Menu */}
            <div
                className={`absolute ${isRtl ? 'right-0' : 'left-0'} top-[100%] mt-2 w-64 rounded-xl bg-white dark:bg-slate-900 shadow-xl shadow-black/5 dark:shadow-black/20 border border-slate-100 dark:border-slate-800/50 transition-all duration-200 origin-top ${isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                    }`}
            >
                <div className="py-2 flex flex-col">
                    {items.map(item => (
                        <React.Fragment key={item.path || item.labelEn}>
                            {item.subItems && item.subItems.length > 0 ? (
                                <DesktopNestedItem item={item} isRtl={isRtl} location={location} />
                            ) : (
                                <Link
                                    to={item.path}
                                    className={`px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary ${location.pathname === item.path
                                            ? 'text-primary font-bold bg-primary/5'
                                            : 'text-slate-700 dark:text-slate-300 font-medium'
                                        }`}
                                >
                                    {isRtl ? item.labelAr : item.labelEn}
                                </Link>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}

function MobileNestedItem({ item, onCloseMenu, isRtl, location }) {
    const [isSubOpen, setIsSubOpen] = useState(false);
    return (
        <div className="flex flex-col w-full">
            <button
                onClick={(e) => { e.preventDefault(); setIsSubOpen(!isSubOpen); }}
                className={`flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors w-full text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800`}
            >
                {isRtl ? item.labelAr : item.labelEn}
                <span className={`material-symbols-outlined text-sm transition-transform duration-200 ${isSubOpen ? 'rotate-180' : ''}`}>
                    expand_more
                </span>
            </button>
            {isSubOpen && (
                <div className={`flex flex-col mt-1 space-y-1 ${isRtl ? 'pr-4 border-r-2 border-primary/20 mr-2' : 'pl-4 border-l-2 border-primary/20 ml-2'}`}>
                    {item.subItems.map(sub => (
                        <Link
                            key={sub.path}
                            to={sub.path}
                            onClick={() => { if (onCloseMenu) onCloseMenu(); }}
                            className={`px-4 py-2 rounded-lg text-xs transition-colors ${location.pathname === sub.path
                                    ? 'text-primary font-bold bg-primary/5'
                                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary'
                                }`}
                        >
                            {isRtl ? sub.labelAr : sub.labelEn}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

function DesktopNestedItem({ item, isRtl, location }) {
    return (
        <div className="group relative">
            <Link
                to={item.path || '#'}
                className="flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary text-slate-700 dark:text-slate-300 font-medium"
            >
                {isRtl ? item.labelAr : item.labelEn}
                <span className="material-symbols-outlined text-sm">
                    {isRtl ? 'chevron_left' : 'chevron_right'}
                </span>
            </Link>
            <div className={`absolute top-0 ${isRtl ? 'right-[95%] mr-1' : 'left-[95%] ml-1'} w-56 rounded-xl bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800/50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden`}>
                <div className="py-2 flex flex-col max-h-[300px] overflow-y-auto">
                    {item.subItems.map(sub => (
                        <Link
                            key={sub.path}
                            to={sub.path}
                            className={`px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary ${location.pathname === sub.path
                                    ? 'text-primary font-bold bg-primary/5'
                                    : 'text-slate-700 dark:text-slate-300 font-medium'
                                }`}
                        >
                            {isRtl ? sub.labelAr : sub.labelEn}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

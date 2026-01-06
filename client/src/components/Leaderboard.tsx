import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_LEADERBOARD } from '../queries';
import type { LeaderboardQueryResponse, LeaderboardStudentEntry } from '../types';
import strings from '../strings.json';
import './Leaderboard.scss';

// Assets
import crownIcon from '/crown.svg';
import gradeIcon from '/grade.svg';
import sectionIcon from '/section.svg';
import schoolLogoFallback from '/school.png';
import appLogo from '/logo.svg';

type Lang = 'en' | 'ar';

export const Leaderboard = () => {
    const [lang, setLang] = useState<Lang>('ar'); 
    const { loading, error, data } = useQuery<LeaderboardQueryResponse>(GET_LEADERBOARD, {
        variables: { schoolId: '1' },
    });

    const t = (key: string): string => {
       
        const entry = (strings as any)[key];
        return entry ? entry[lang] : key;
    };

    if (loading) return <div className="loading">Loading...</div>;
    if (error) return <div className="error">Error: {error.message}</div>;

    if (!data) return null;

    const { school, students } = data.studentsLeaderboard;

    // Sort students by points descending
    const sortedStudents = [...students].sort((a, b) => b.points - a.points);
    const top3 = sortedStudents.slice(0, 3);
    const rest = sortedStudents.slice(3);

    const getRankClass = (index: number) => {
        if (index === 0) return 'rank-1';
        if (index === 1) return 'rank-2';
        if (index === 2) return 'rank-3';
        return '';
    };

    const getPlaceText = (index: number) => {
        if (index === 0) return t('first place');
        if (index === 1) return t('second place');
        if (index === 2) return t('third place');
        return '';
    };

    
    const getAvatar = (student: LeaderboardStudentEntry) => {
        if (student.studentImage) return student.studentImage;
        
        return `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name.en)}&background=random`;
    };

    return (
        <div className={`leaderboard-container ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
            <div className="leaderboard-bg"></div>

            <div className="top-bar">
                <img src={appLogo} alt="SchoolVoice" className="app-logo" />
                <div className="lang-toggle" onClick={() => setLang(l => l === 'en' ? 'ar' : 'en')}>
                    {lang === 'en' ? '🇦🇪 AR' : '🇨🇦 EN'}
                </div>
            </div>

            <div className="header-section">
                <div className="school-info">
                    <div className="school-logo">
                        <img src={school.image || schoolLogoFallback} alt="School Logo" />
                    </div>
                    <div className="school-text">
                        <div className="page-title">{t('leaderboard')}</div>
                        <h1>{school.name[lang]}</h1>
                    </div>
                </div>
            </div>

            <div className="podium-section">
                {top3.map((student, index) => (
                    <div key={student.id} className={`student-card ${getRankClass(index)}`}>
                        {index === 0 && <img src={crownIcon} className="crown-icon" alt="Crown" />}

                        <div className={`avatar-wrapper border-${getRankClass(index)}`}>
                            <img src={getAvatar(student)} alt={student.name[lang]} />
                        </div>

                        <div className="student-name">{student.name[lang]}</div>
                        <div className="rank-label">{getPlaceText(index)}</div>

                        <div className="points-wrapper">
                            <div className="points-badge">
                                {student.points} PT
                            </div>
                        </div>

                        <div className="stats-row">
                            <div className="stat-item">
                                <img src={sectionIcon} alt="Section" />
                                <span>{lang === 'ar' ? student.section : student.section}</span>
                            </div>
                            <div className="stat-item">
                                <img src={gradeIcon} alt="Grade" />
                                <span>{t('grade')} {lang === 'ar' ? student.grade : student.grade}</span>
                            </div>
                        </div>

                        <div className="rank-circle">{index + 1}</div>
                    </div>
                ))}
            </div>

            {rest.length > 0 && (
                <div className="others-list">
                    {rest.map((student, index) => (
                        <div key={student.id} className="list-item">
                            <div className="rank-num">{index + 4}</div>
                            <img className="avatar-small" src={getAvatar(student)} alt={student.name[lang]} />
                            <div className="info">
                                <div>{student.name[lang]}</div>
                            </div>
                            <div className="points">{student.points} PT</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

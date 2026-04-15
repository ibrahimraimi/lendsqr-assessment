'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

import { api } from '@/lib/api';
import type { UserDB } from '@/lib/db';
import { Button } from '@/components/common/Button/Button';

import "./page.scss"

const UserDetails: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [userData, setUserData] = useState<UserDB | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const user = await api.getUserDetails(id);
        setUserData(user);
      } catch (err) {
        console.error('Failed to fetch user details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [id]);

  if (loading) return <div className="user-details">Loading...</div>;
  if (!userData) return <div className="user-details">User not found</div>;

  return (
    <div className="user-details">
      <button className="user-details__back" onClick={() => router.push('/dashboard/users')}>
        &#8592; Back to Users
      </button>

      <div className="user-details__header">
        <h1 className="user-details__title">User Details</h1>
        <div className="user-details__actions">
          <Button variant="outline" className="user-details__btn-blacklist">BLACKLIST USER</Button>
          <Button variant="outline" className="user-details__btn-activate">ACTIVATE USER</Button>
        </div>
      </div>

      <div className="user-details__top-card">
        <div className="user-details__profile-info">
          <div className="user-details__avatar">
             <div className="user-details__avatar-placeholder">
               <svg viewBox="0 0 24 24" fill="none" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
                 <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#213F7D"/>
               </svg>
             </div>
          </div>
          <div className="user-details__name-tier">
            <h2>{userData.fullName}</h2>
            <p>{userData.id}</p>
          </div>
          
          <div className="user-details__tier">
             <p>User's Tier</p>
             <div className="user-details__stars">
               {Array.from({ length: 3 }).map((_, i) => (
                 <span key={i}>{i < userData.tier ? '★' : '☆'}</span>
               ))}
             </div>
          </div>

          <div className="user-details__bank-info">
            <h2>{userData.education?.monthlyIncome?.split('-')[0] || '0.00'}</h2>
            <p>{userData.accountNumber}/{userData.bank}</p>
          </div>
        </div>

        <div className="user-details__tabs">
          <button className="user-details__tab user-details__tab--active">General Details</button>
          <button className="user-details__tab">Documents</button>
          <button className="user-details__tab">Bank Details</button>
          <button className="user-details__tab">Loans</button>
          <button className="user-details__tab">Savings</button>
          <button className="user-details__tab">App and System</button>
        </div>
      </div>

      <div className="user-details__details-card">
        <section className="details-section">
          <h3 className="details-section__title">Personal Information</h3>
          <div className="details-section__grid">
            <div className="details-item"><span>FULL NAME</span><p>{userData.fullName}</p></div>
            <div className="details-item"><span>PHONE NUMBER</span><p>{userData.phone}</p></div>
            <div className="details-item"><span>EMAIL ADDRESS</span><p>{userData.email}</p></div>
            <div className="details-item"><span>BVN</span><p>{userData.profile?.bvn}</p></div>
            <div className="details-item"><span>GENDER</span><p>{userData.profile?.gender}</p></div>
            <div className="details-item"><span>MARITAL STATUS</span><p>{userData.profile?.maritalStatus}</p></div>
            <div className="details-item"><span>CHILDREN</span><p>{userData.profile?.children}</p></div>
            <div className="details-item"><span>TYPE OF RESIDENCE</span><p>{userData.profile?.typeOfResidence}</p></div>
          </div>
        </section>

        <section className="details-section">
          <h3 className="details-section__title">Education and Employment</h3>
          <div className="details-section__grid">
            <div className="details-item"><span>LEVEL OF EDUCATION</span><p>{userData.education?.levelOfEducation}</p></div>
            <div className="details-item"><span>EMPLOYMENT STATUS</span><p>{userData.education?.employmentStatus}</p></div>
            <div className="details-item"><span>SECTOR OF EMPLOYMENT</span><p>{userData.education?.sectorOfEmployment}</p></div>
            <div className="details-item"><span>DURATION OF EMPLOYMENT</span><p>{userData.education?.durationOfEmployment}</p></div>
            <div className="details-item"><span>OFFICE EMAIL</span><p>{userData.education?.officeEmail}</p></div>
            <div className="details-item"><span>MONTHLY INCOME</span><p>{userData.education?.monthlyIncome}</p></div>
            <div className="details-item"><span>LOAN REPAYMENT</span><p>{userData.education?.loanRepayment}</p></div>
          </div>
        </section>

        <section className="details-section">
          <h3 className="details-section__title">Socials</h3>
          <div className="details-section__grid">
            <div className="details-item"><span>TWITTER</span><p>{userData.socials?.twitter}</p></div>
            <div className="details-item"><span>FACEBOOK</span><p>{userData.socials?.facebook}</p></div>
            <div className="details-item"><span>INSTAGRAM</span><p>{userData.socials?.instagram}</p></div>
          </div>
        </section>

        <section className="details-section">
          <h3 className="details-section__title">Guarantor</h3>
          <div className="details-section__grid">
            <div className="details-item"><span>FULL NAME</span><p>{userData.guarantor?.fullName}</p></div>
            <div className="details-item"><span>PHONE NUMBER</span><p>{userData.guarantor?.phone}</p></div>
            <div className="details-item"><span>EMAIL ADDRESS</span><p>{userData.guarantor?.email}</p></div>
            <div className="details-item"><span>RELATIONSHIP</span><p>{userData.guarantor?.relationship}</p></div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default UserDetails;

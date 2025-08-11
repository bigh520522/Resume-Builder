import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { LuCirclePlus } from 'react-icons/lu';
import moment from 'moment';
import ResumeSummaryCard from '../../components/Cards/ResumeSummaryCard';
import Modal from '../../components/Modal';
import CreateResumeForm from '../Home/CreateResumeForm';

const Dashboard = () => {
  const navigate = useNavigate();

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResumes, setAllResumes] = useState([]);

  const fetchAllResumes = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      console.log("Resumes API data:", response.data); // ✅ Debug log

      // Ensure array and avoid null issues
      const resumes = Array.isArray(response.data) ? response.data : [];

      setAllResumes(resumes);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-7 pt-1 pb-6 px-4 md:px-0">

        {/* Add New Resume Card */}
        <div
          className="h-[300px] flex flex-col gap-5 items-center justify-center bg-white rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-58/5 cursor-pointer"
          onClick={() => setOpenCreateModal(true)}
        >
          <div className="w-12 h-12 flex items-center justify-center bg-purple-200/60 rounded-2xl">
            <LuCirclePlus className="text-xl text-purple-500" />
          </div>
          <h3 className="font-medium text-gray-800">Add New Resume</h3>
        </div>

        {/* Resume Cards */}
        {allResumes.map((resume) => {
          const imgUrl =
            resume?.thumbnailLink ||
            resume?.thumbnailURL || // alternate key
            resume?.thumbnail ||    // alternate key
            "/placeholder.png";

          // Expanded date field check
          const lastUpdatedDate =
            resume?.updatedAt ||
            resume?.lastModified ||
            resume?.modifiedAt ||
            resume?.last_update ||        
            resume?.updated_on ||         
            resume?.lastUpdate ||         
            resume?.updatedDate ||        
            resume?.meta?.updatedAt ||    
            resume?.meta?.lastModified;   

          return (
            <ResumeSummaryCard
              key={resume?._id}
              imgUrl={imgUrl}
              title={resume?.title || "Untitled Resume"}
              lastUpdated={
                lastUpdatedDate
                  ? moment(lastUpdatedDate).format("Do MMM YYYY")
                  : "Not updated yet"
              }
              onSelect={() => navigate(`/resume/${resume?._id}`)}
            />
          );
        })}
      </div>

      {/* Create Resume Modal */}
      <Modal
        isOpen={openCreateModal}
        onClose={() => {
          setOpenCreateModal(false);
        }}
        hideHeader
      >
        <div>
          <CreateResumeForm />
        </div>
      </Modal>
    </DashboardLayout>
  );
};

export default Dashboard;

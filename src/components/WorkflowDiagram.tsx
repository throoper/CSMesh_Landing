import React from 'react';
import { Box } from '@mui/material';

const WorkflowDiagram: React.FC = () => {
  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 1200,
        mx: 'auto',
        my: 4
      }}
    >
      <svg
        viewBox="0 0 1200 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto' }}
      >
        {/* Step 1: Record & Transcribe */}
        <g>
          {/* Background Circle */}
          <circle cx="150" cy="150" r="80" fill="#F3F4F6" />

          {/* Microphone Icon */}
          <path
            d="M150 110c-11 0-20 9-20 20v20c0 11 9 20 20 20s20-9 20-20v-20c0-11-9-20-20-20z"
            fill="#3B82F6"
          />
          <path
            d="M150 175c-16.5 0-30-13.5-30-30h-10c0 20.4 15.4 37.2 35 39.7V200h-15v10h40v-10h-15v-15.3c19.6-2.5 35-19.3 35-39.7h-10c0 16.5-13.5 30-30 30z"
            fill="#3B82F6"
          />

          {/* Label */}
          <text x="150" y="240" textAnchor="middle" fontSize="18" fontWeight="600" fill="#1F2937">
            Record & Transcribe
          </text>
          <text x="150" y="260" textAnchor="middle" fontSize="14" fill="#6B7280">
            Zoom, Gong, etc.
          </text>
        </g>

        {/* Arrow 1 */}
        <g>
          <path
            d="M250 150 L430 150"
            stroke="#E5E7EB"
            strokeWidth="3"
          />
          <path
            d="M430 150 L420 145 L420 155 Z"
            fill="#E5E7EB"
          />
        </g>

        {/* Step 2: AI Extraction */}
        <g>
          {/* Background Circle */}
          <circle cx="600" cy="150" r="80" fill="#F3F4F6" />

          {/* AI Brain Icon */}
          <path
            d="M600 110c-22.1 0-40 17.9-40 40 0 8.8 2.8 16.9 7.6 23.5-1 2.4-1.6 5-1.6 7.7 0 11 9 20 20 20h28c11 0 20-9 20-20 0-2.7-.6-5.3-1.6-7.7 4.8-6.6 7.6-14.7 7.6-23.5 0-22.1-17.9-40-40-40z"
            fill="#8B5CF6"
          />
          <circle cx="590" cy="145" r="5" fill="white" />
          <circle cx="610" cy="145" r="5" fill="white" />
          <path
            d="M585 165c0 8.3 6.7 15 15 15s15-6.7 15-15"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Sparkle effects */}
          <circle cx="560" cy="130" r="3" fill="#A78BFA" />
          <circle cx="640" cy="135" r="3" fill="#A78BFA" />
          <circle cx="575" cy="180" r="3" fill="#A78BFA" />
          <circle cx="625" cy="175" r="3" fill="#A78BFA" />

          {/* Label */}
          <text x="600" y="240" textAnchor="middle" fontSize="18" fontWeight="600" fill="#1F2937">
            AI Extraction
          </text>
          <text x="600" y="260" textAnchor="middle" fontSize="14" fill="#6B7280">
            Analyze & Structure
          </text>
        </g>

        {/* Arrow 2 */}
        <g>
          <path
            d="M700 150 L880 150"
            stroke="#E5E7EB"
            strokeWidth="3"
          />
          <path
            d="M880 150 L870 145 L870 155 Z"
            fill="#E5E7EB"
          />
        </g>

        {/* Step 3: Push to Tools */}
        <g>
          {/* Background Circle */}
          <circle cx="1050" cy="150" r="80" fill="#F3F4F6" />

          {/* Multiple Platform Icons (simplified) */}
          <rect x="1020" y="125" width="25" height="25" rx="4" fill="#0052CC" />
          <text x="1032.5" y="142" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">J</text>

          <rect x="1050" y="125" width="25" height="25" rx="4" fill="#FF3D57" />
          <text x="1062.5" y="142" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">M</text>

          <rect x="1020" y="155" width="25" height="25" rx="4" fill="#5E6AD2" />
          <text x="1032.5" y="172" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">L</text>

          <rect x="1050" y="155" width="25" height="25" rx="4" fill="#6B7280" />
          <text x="1062.5" y="172" textAnchor="middle" fontSize="12" fontWeight="bold" fill="white">+</text>

          {/* Label */}
          <text x="1050" y="240" textAnchor="middle" fontSize="18" fontWeight="600" fill="#1F2937">
            Push to Your Tools
          </text>
          <text x="1050" y="260" textAnchor="middle" fontSize="14" fill="#6B7280">
            Jira, Monday, Linear
          </text>
        </g>
      </svg>
    </Box>
  );
};

export default WorkflowDiagram;

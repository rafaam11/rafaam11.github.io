(function (root, factory) {
  var value = factory();
  if (typeof module === 'object' && module.exports) module.exports = value;
  root.PortfolioData = value;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var capabilities = [
    {
      key: 'medical-navigation',
      methods: ['3D Slicer', 'VTK', 'Qt', 'OpenIGTLink', 'Optical tracking', 'Tool calibration'],
      translations: {
        ko: {
          title: '수술 내비게이션·광학 추적',
          summary: '광학 추적 장치, 의료영상, 수술 도구 자세, 정합 상태를 하나의 좌표계로 묶어 의료진이 읽을 수 있는 내비게이션 화면과 데이터 흐름으로 구성합니다.',
          validation: '동작하는 프로토타입, 반복 가능한 장치 연결, 좌표계 표시, 명시적 한계로 검증합니다.',
          cardSummary: '추적 장치와 영상의 좌표를 읽을 수 있는 수술 내비게이션으로 바꿉니다.',
          cardValidation: '프로토타입, 장치 연결, 좌표 표시를 반복 점검합니다.'
        },
        en: {
          title: 'Surgical Navigation & Optical Tracking',
          summary: 'Bring optical trackers, medical images, surgical instrument poses, and registration state into one coordinate frame, then into a navigation interface and data flow clinicians can read.',
          validation: 'Use working prototypes, repeatable device connections, visible coordinate frames, and explicit limitations.',
          cardSummary: 'Turn tracker and image coordinates into surgical navigation users can read.',
          cardValidation: 'Repeat prototype, device, and coordinate-display checks.'
        }
      }
    },
    {
      key: 'registration',
      methods: ['PCA', 'ICP', 'CLPSO', 'Open3D', 'OpenCV', 'SciPy'],
      translations: {
        ko: {
          title: '3D 정합·컴퓨터비전',
          summary: '특징점, 표면, 점군, 의료영상의 좌표 관계를 모델링하고 반복 가능한 정합과 최적화로 연결합니다.',
          validation: '대응점, 잔차, 변환 경로, 재현 가능한 실험을 함께 남겨 결과를 확인합니다.',
          cardSummary: '좌표계와 3D 데이터를 검증 가능한 정합 문제로 바꿉니다.',
          cardValidation: '변환 경로, 잔차, 반복 실험으로 확인합니다.'
        },
        en: {
          title: '3D Registration & Computer Vision',
          summary: 'Model coordinate relationships across landmarks, surfaces, point clouds, and medical images, then turn them into repeatable registration and optimization workflows.',
          validation: 'Keep correspondences, residuals, transform paths, and reproducible experiments visible with the result.',
          cardSummary: 'Turn coordinate systems and 3D data into testable registration problems.',
          cardValidation: 'Check transform paths, residuals, and repeatable experiments.'
        }
      }
    },
    {
      key: 'xr-engineering',
      methods: ['Unity', 'OpenXR', 'MRTK', 'HoloLens 2', 'Meta Quest', 'Galaxy XR', 'Photon PUN2'],
      translations: {
        ko: {
          title: 'XR·공간 컴퓨팅',
          summary: '헤드셋 위의 공간 UI, 멀티유저 동기화, 의료 3D 모델, 장치 제약을 하나의 XR 애플리케이션으로 통합합니다.',
          validation: '실제 헤드셋 프로토타입, 멀티유저 시연, 전문가 피드백, 시나리오 재생으로 확인합니다.',
          cardSummary: '공간 UI와 의료 3D 모델을 동작하는 XR 앱으로 통합합니다.',
          cardValidation: '헤드셋 시연, 동기화, 시나리오 재생으로 확인합니다.'
        },
        en: {
          title: 'XR & Spatial Computing',
          summary: 'Integrate spatial UI, multi-user synchronization, medical 3D models, and device constraints into one XR application.',
          validation: 'Use on-device prototypes, multi-user demonstrations, expert feedback, and scenario replay.',
          cardSummary: 'Integrate spatial UI and medical 3D models into a working XR application.',
          cardValidation: 'Check on-device demos, synchronization, and scenario replay.'
        }
      }
    },
    {
      key: 'sensor-fusion',
      methods: ['ToF-RGB calibration', 'SAM3 segmentation', 'SICK TiM LiDAR', 'Zenoh', 'Behaviour-tree actions'],
      translations: {
        ko: {
          title: '로봇 비전·센서 통합',
          summary: 'RGB·ToF·LiDAR 센서와 로봇 좌표계를 하나의 좌표 모델로 정렬하고, 인지 결과를 안전 판단과 로봇 시스템으로 연결합니다.',
          validation: '포인트클라우드, 센서 정렬, 비전 결과, 안전 정책 출력을 통합과 현장 검증에서 대조합니다.',
          cardSummary: '센서와 로봇의 좌표를 정렬해 인지 결과를 로봇 시스템에 연결합니다.',
          cardValidation: '정렬, 비전, 정책 결과를 통합과 현장에서 확인합니다.'
        },
        en: {
          title: 'Robot Vision & Sensor Integration',
          summary: 'Align RGB, ToF, and LiDAR sensors with the robot frame in one coordinate model, and connect perception results to safety decisions and the robot system.',
          validation: 'Compare point clouds, sensor alignment, vision outputs, and safety-policy outputs during integration and field validation.',
          cardSummary: 'Align sensor and robot coordinates and connect perception to the robot system.',
          cardValidation: 'Inspect alignment, vision, and policy outputs in integration and field tests.'
        }
      }
    },
    {
      key: 'ai-product-engineering',
      methods: ['Requirements & architecture', 'Acceptance criteria', 'Automated tests', 'Release operations', 'Human review'],
      translations: {
        ko: {
          title: 'AI 활용 제품 엔지니어링',
          summary: '직접 겪은 문제를 요구사항과 아키텍처로 바꾸고, AI로 구현을 증폭하되 수용 기준과 최종 판단은 사람이 소유합니다.',
          validation: '자동화 테스트, 릴리스 아티팩트, 운영 기록, 사람의 리뷰와 수용 판정으로 검증합니다.',
          cardSummary: '생활에서 발견한 문제를 테스트·릴리스·운영되는 제품으로 만듭니다.',
          cardValidation: '수용 기준, 테스트, 릴리스, 사람 리뷰로 확인합니다.'
        },
        en: {
          title: 'Product Engineering with AI',
          summary: 'Turn personally experienced problems into requirements and architecture, use AI to amplify implementation, and keep acceptance criteria and final judgment human-owned.',
          validation: 'Use automated tests, release artifacts, operating records, and human review and acceptance.',
          cardSummary: 'Turn lived problems into tested, released, and operated products.',
          cardValidation: 'Check acceptance criteria, tests, releases, and human review.'
        }
      }
    }
  ];

  var tiers = [
    { key: 'surgical-robotics', slugs: ['surgical-navigation', 'digital-occlusion-workflow', 'rtms-navigation', 'mandibular-fracture'], translations: { ko: { label: '수술 로보틱스·내비게이션' }, en: { label: 'Surgical Robotics & Navigation' } } },
    { key: 'spatial-computing', slugs: ['skadi-tracking-software', 'respiratory-surface-guidance'], translations: { ko: { label: '컴퓨터비전·3D 공간 컴퓨팅' }, en: { label: 'Computer Vision & 3D Spatial Computing' } } },
    { key: 'xr', slugs: ['life-careverse'], translations: { ko: { label: 'XR·공간 시각화' }, en: { label: 'XR & Spatial Visualization' } } },
    { key: 'robotics', slugs: ['unmanned-forklift'], translations: { ko: { label: '로보틱스·자동화' }, en: { label: 'Robotics & Automation' } } },
    { key: 'ai-build-lab', slugs: ['ai-build-lab'], translations: { ko: { label: 'AI 빌드 랩' }, en: { label: 'AI Build Lab' } } }
  ];

  var impactMetrics = [];

  function project(record) {
    var primaryCapability = record.capabilityKeys[0];
    var crossCapabilities = record.capabilityKeys.slice(1);
    return Object.assign({
      primaryCapability: primaryCapability,
      crossCapabilities: crossCapabilities,
      links: []
    }, record);
  }

  var highlights = {
  "publications": [
    {
      "year": "2026",
      "translations": {
        "ko": {
          "title": "Development and Clinical Evaluation of an Extended Reality-Based Consultation Platform \"OMFS VR Consultation App\" for Enhanced Patient Understanding in Orthognathic Surgery",
          "venue": "2026 의료메타버스학회 춘계 학술대회 · 포스터 발표 · 공동저자"
        },
        "en": {
          "title": "Development and Clinical Evaluation of an Extended Reality-Based Consultation Platform \"OMFS VR Consultation App\" for Enhanced Patient Understanding in Orthognathic Surgery",
          "venue": "2026 Spring Conference, Korean Society of Medical Metaverse · Poster presentation · Co-author"
        }
      }
    },
    {
      "year": "2024",
      "href": "https://link.springer.com/article/10.1007/s10278-024-01014-z",
      "translations": {
        "ko": {
          "title": "A Proof of Concept: Optimized Jawbone-Reduction Model for Mandibular Fracture Surgery",
          "venue": "Journal of Imaging Informatics in Medicine (SCIE, Q1) · 학술지 논문 · 공동 제1저자 (Joint first author)"
        },
        "en": {
          "title": "A Proof of Concept: Optimized Jawbone-Reduction Model for Mandibular Fracture Surgery",
          "venue": "Journal of Imaging Informatics in Medicine (SCIE, Q1) · Journal article · Joint first author"
        }
      }
    },
    {
      "year": "2022",
      "translations": {
        "ko": {
          "title": "Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery",
          "venue": "ACCAS 2022 · 국제학회 논문 · 제1저자"
        },
        "en": {
          "title": "Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery",
          "venue": "ACCAS 2022 · International conference paper · First author"
        }
      }
    }
  ],
  "patents": {
    "filed": 7,
    "registered": 3,
    "items": [
      {
        "year": "2024",
        "status": "registered",
        "translations": {
          "ko": {
            "title": "수술도구의 실시간 3차원 위치추적을 위한 좌표계 정합 방법"
          },
          "en": {
            "title": "Coordinate-frame registration method for real-time 3D tracking of surgical instruments"
          }
        }
      },
      {
        "year": "2024",
        "status": "registered",
        "translations": {
          "ko": {
            "title": "위치 추적 장치 및 방법"
          },
          "en": {
            "title": "Position tracking device and method"
          }
        }
      },
      {
        "year": "2024",
        "status": "filed",
        "translations": {
          "ko": {
            "title": "2축 회전 방식의 스테레오 카메라 구동 장치 및 방법"
          },
          "en": {
            "title": "Two-axis rotating stereo-camera actuation device and method"
          }
        }
      },
      {
        "year": "2021",
        "status": "filed",
        "translations": {
          "ko": {
            "title": "다관절 링크구조를 이용한 4족 보행 로봇"
          },
          "en": {
            "title": "Quadruped walking robot using a multi-joint link structure"
          }
        }
      },
      {
        "year": "2019",
        "status": "registered",
        "translations": {
          "ko": {
            "title": "탄성부를 포함하는 옷걸이"
          },
          "en": {
            "title": "Clothes hanger with an elastic section"
          }
        }
      },
      {
        "year": "2019",
        "status": "filed",
        "translations": {
          "ko": {
            "title": "조립하여 수납공간을 조절할 수 있는 캐리어"
          },
          "en": {
            "title": "Assemblable carrier with adjustable storage space"
          }
        }
      },
      {
        "year": "2015",
        "status": "filed",
        "translations": {
          "ko": {
            "title": "일회용 종이컵 수거함"
          },
          "en": {
            "title": "Disposable paper-cup collection bin"
          }
        }
      }
    ]
  },
  "awards": [
    {
      "year": "2024",
      "translations": {
        "ko": {
          "title": "우수포스터상"
        },
        "en": {
          "title": "Best Poster Award"
        }
      }
    },
    {
      "year": "2023",
      "translations": {
        "ko": {
          "title": "우수논문상"
        },
        "en": {
          "title": "Best Paper Award"
        }
      }
    },
    {
      "year": "2020",
      "translations": {
        "ko": {
          "title": "엔지니어링 페어 장려상 (5절 링크 기반 4족 보행 로봇)"
        },
        "en": {
          "title": "Encouragement Prize, Engineering Fair (five-bar-linkage quadruped robot)"
        }
      }
    },
    {
      "year": "2020",
      "translations": {
        "ko": {
          "title": "ROS 기반 자율주행 교육 동상"
        },
        "en": {
          "title": "Bronze Prize, ROS-based autonomous-driving training"
        }
      }
    },
    {
      "year": "2019",
      "translations": {
        "ko": {
          "title": "국제 TRIZ 경진대회 대상"
        },
        "en": {
          "title": "Grand Prize, International TRIZ Competition"
        }
      }
    },
    {
      "year": "2019",
      "translations": {
        "ko": {
          "title": "창업아이디어 경진대회 최우수상"
        },
        "en": {
          "title": "Grand Prize, Startup Idea Competition"
        }
      }
    },
    {
      "year": "2019",
      "translations": {
        "ko": {
          "title": "대학창의발명대회 후원기관상"
        },
        "en": {
          "title": "Sponsor's Award, University Creative Invention Contest"
        }
      }
    },
    {
      "year": "2019",
      "translations": {
        "ko": {
          "title": "GREEN 지구 공모전 우수상"
        },
        "en": {
          "title": "Excellence Award, GREEN Earth Competition"
        }
      }
    },
    {
      "year": "2015",
      "translations": {
        "ko": {
          "title": "대학창의발명대회 우수상"
        },
        "en": {
          "title": "Excellence Award, University Creative Invention Contest"
        }
      }
    }
  ]
};

  var projects = [
    project({
      slug: 'surgical-navigation',
      tier: 'surgical-robotics',
      period: '2023.07 – present',
      evidenceState: 'prototype',
      lifecycleState: 'ongoing',
      capabilityKeys: ['registration', 'medical-navigation', 'xr-engineering'],
      route: 'projects/surgical-navigation/',
      tech: ['HoloLens 2', 'Optical tracking', '3D Slicer', 'Unity', 'MRTK', 'OpenIGTLink', 'Holographic Remoting', 'C++', 'Qt 6', 'CTest', 'NSIS', 'Cython'],
      media: {
        lead: {
          id: 'surgical-navigation-hololens-demo-01',
          type: 'video',
          status: 'approved',
          publicPath: 'assets/projects/surgical-navigation/surgical-navigation-hololens-demo-01.mp4',
          preload: 'metadata',
          videoPolicy: {
            maxBytes: 100000000,
            targetDurationSeconds: 159.833333,
            toleranceSeconds: 0.2,
            width: 1280,
            height: 720,
            codec: 'h264',
            requireNoAudio: true,
            requireFastStart: true
          }
        },
        video: {
          id: 'surgical-navigation-hololens-demo-01',
          type: 'video',
          status: 'approved',
          publicPath: 'assets/projects/surgical-navigation/surgical-navigation-hololens-demo-01.mp4',
          preload: 'metadata',
          videoPolicy: {
            maxBytes: 100000000,
            targetDurationSeconds: 159.833333,
            toleranceSeconds: 0.2,
            width: 1280,
            height: 720,
            codec: 'h264',
            requireNoAudio: true,
            requireFastStart: true
          }
        },
        poster: {
          id: 'surgical-navigation-hololens-poster-01',
          type: 'image',
          status: 'approved',
          publicPath: 'assets/projects/surgical-navigation/surgical-navigation-hololens-poster-01.png'
        },
        gallery: []
      },
      pdf: { ko: 'assets/pdfs/surgical-navigation-ko.pdf', en: 'assets/pdfs/surgical-navigation-en.pdf' },
      pdfSequence: {
        middle: ['smcnavi-overview', 'smcnavi-workflows', 'registration-calibration', 'hololens-interface'],
        evidenceId: 'surgical-navigation-hololens-demo-01',
        diagram: { storySectionKey: 'system-architecture' },
        figureIds: [
          'surgical-navigation-smcnavi-features-01',
          'surgical-navigation-smcnavi-ui-01',
          'surgical-navigation-smcnavi-workflows-01',
          'surgical-navigation-gallery-02',
          'surgical-navigation-gallery-03',
          'surgical-navigation-gallery-05'
        ]
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '정합·추적·캘리브레이션을 3D Slicer에 통합, OprNavi·OmfsNavi로 재구성',
          tags: ['3D Slicer', '광학 추적', 'OpenIGTLink', 'C++ · Qt 6', 'HoloLens 2'],
          brief: {
            problem: ['영상·환자·도구·공간 표시가 분절', '정합 상태와 데이터 흐름 검토 어려움'],
            did: ['아키텍처 설계·사실상 단독 개발', '추적·정합·캘리브레이션·HoloLens 확장', '2026 OprNavi v0.1.0·OmfsNavi 재구성'],
            result: ['6개 구강악안면 워크플로 구현·시연', 'SMCNavi→HoloLens 팬텀 통합 시험'],
            team: ['DIGITRACK·삼성서울병원 연구 협력', '요구사항·수용 기준 공동 검토']
          },
          sections: {
            'smcnavi-overview': { items: ['맞춤형 3D Slicer 데스크톱 플랫폼', 'DICOM·3D 모델 로딩, MPR·3D 시각화', 'HoloLens 기능은 별도 PC 확장', '2023 내비 참여 → 2025 SMCNavi 본격 구현', '연구진 요구 → 모듈·설치 패키지·사용 안내'] },
            'smcnavi-workflows': { items: ['상악종양 제거술 내비게이션', '하악종양 제거술 내비게이션', '양악수술 내비게이션', '하악운동 트래킹', '골이식 위치설정', '광대·안와 골절 미러링'] },
            'system-architecture': { items: ['광학 추적 → SMCNavi 변환·정합·워크플로', 'OpenIGTLink → PC 확장(변환·영상·모델)', 'Holographic Remoting ↔ HoloLens 2'] },
            'registration-calibration': { items: ['광학 추적 SDK·실시간 마커 파이프라인', '영상·환자·마커·기구 좌표 변환 체인', '환자 정합·정합 상태 피드백', '마커·비표준·장기구 캘리브레이션', '미러 평면 정합·피봇점 설정', '2026 지연 측정 하네스 설계·계측'] },
            'hololens-interface': { items: ['OpenIGTLink 변환·영상·모델 교환', 'Unity·MRTK PC 렌더링·공간 배치', 'Holographic Remoting으로 HoloLens 2 표시', '상호작용 입력을 PC 확장으로 반환', '광학 추적·SMCNavi·HoloLens 팬텀 시험', 'HoloLens 확장은 2024–2025 종료', 'Galaxy XR WebRTC 미러링(2025.11–2026.01)'] },
            'navigation-lineage': { items: ['공용 추적 서비스·SDK v7.1.2 이전', '핸즈프리 조작 PoC(풋스위치·음성)', 'OprNavi v0.1.0 범용 케이스 기반 내비', '안전 마진·끝점–표면 가이던스', '점별 잔차 RMSE·정합 프리셋', '추적 녹화·재생·트래커 진단', 'OmfsNavi Slicer·Qt 6·C++ 모듈', '독립 확인점·수술 계획 importer'] }
          },
          sceneCaption: '팬텀 실험 구성과 좌표 정합 체인(합성 형상)',
          leadCaption: 'HoloLens 확장(2024–2025, 종료) — 디지털 트윈·추적 기구·영상 표시 연결 시연'
        },
        en: {
          thesis: 'Registration, tracking, and calibration in 3D Slicer, rebuilt as OprNavi and OmfsNavi',
          tags: ['3D Slicer', 'Optical tracking', 'OpenIGTLink', 'C++ · Qt 6', 'HoloLens 2'],
          brief: {
            problem: ['Images, patient, tools, and display were fragmented', 'Registration state and data flow hard to inspect'],
            did: ['Architecture and near-solo development', 'Tracking, registration, calibration, HoloLens extension', '2026 OprNavi v0.1.0 and OmfsNavi rebuild'],
            result: ['Six oral and maxillofacial workflows built and demonstrated', 'SMCNavi-to-HoloLens phantom integration tests'],
            team: ['DIGITRACK and Samsung Medical Center research collaboration', 'Joint review of requirements and acceptance criteria']
          },
          sections: {
            'smcnavi-overview': { items: ['Custom 3D Slicer desktop platform', 'DICOM and 3D model loading, MPR and 3D views', 'HoloLens features as a separate PC extension', 'Navigation work from 2023, SMCNavi build from 2025', 'Researcher needs → modules, installer, user guide'] },
            'smcnavi-workflows': { items: ['Maxillary tumour resection navigation', 'Mandibular tumour resection navigation', 'Orthognathic surgery navigation', 'Mandibular motion tracking', 'Bone-graft positioning', 'Zygomatic and orbital fracture mirroring'] },
            'system-architecture': { items: ['Optical tracking → SMCNavi transforms, registration, workflows', 'OpenIGTLink → PC extension (transforms, images, models)', 'Holographic Remoting ↔ HoloLens 2'] },
            'registration-calibration': { items: ['Optical-tracking SDK and live marker pipeline', 'Image, patient, marker, and tool transform chain', 'Patient registration with state feedback', 'Marker, non-standard, and long-tool calibration', 'Mirror-plane registration and pivot setup', '2026: latency measurement harness design'] },
            'hololens-interface': { items: ['OpenIGTLink exchange of transforms, images, models', 'Unity and MRTK rendering and placement on the PC', 'HoloLens 2 display via Holographic Remoting', 'Interaction input returned to the PC extension', 'Tracker, SMCNavi, and HoloLens phantom tests', 'HoloLens extension ended 2024–2025', 'Galaxy XR WebRTC mirroring experiment (2025.11–2026.01)'] },
            'navigation-lineage': { items: ['Shared tracking service, SDK v7.1.2 migration', 'Hands-free control PoC (foot switch, voice)', 'OprNavi v0.1.0 general case-based navigation', 'Safety margin, tip-to-surface guidance', 'Per-point residual RMSE, registration presets', 'Tracking record/replay, tracker diagnostics', 'OmfsNavi: Slicer, Qt 6, C++ modules', 'Independent check point, surgical-plan importer'] }
          },
          sceneCaption: 'Phantom setup and transform chain (synthetic geometry)',
          leadCaption: 'HoloLens extension (2024–2025, ended) — digital twin, tracked instruments and image display demo'
        }
      },
      // Web-only one-minute film (scripts/film/); excluded from the PDF source digest.
      film: {
        path: 'assets/films/surgical-navigation.mp4',
        poster: 'assets/films/surgical-navigation.webp',
        durationSeconds: 60,
        ko: {
          caption: '1분 소개 영상: 3D 재현(합성 형상)과 실제 화면. 두개골 모델 BodyParts3D, © DBCLS, CC BY 4.0',
          alt: '팬텀 실험용 수술실에서 추적 도구로 두개골 모형을 겨누고 화면으로 위치를 확인하는 3D 재현 영상',
          cues: [
            { start: 0.5, end: 4.8, text: '수술 내비게이션 — 팬텀 실험 환경' },
            { start: 5, end: 9.3, text: '영상, 환자, 도구, 공간 표시가 따로 놓여 있었습니다' },
            { start: 9.5, end: 13.8, text: '정합 상태와 데이터 흐름도 확인하기 어려웠습니다' },
            { start: 14, end: 18.5, text: '광학 추적기가 마커의 위치를 실시간으로 읽습니다' },
            { start: 18.7, end: 23.2, text: '영상, 환자, 마커, 기구를 하나의 좌표 체인으로 연결합니다' },
            { start: 23.4, end: 27.9, text: '영상 모델과 팬텀을 정합합니다' },
            { start: 28.1, end: 32.6, text: '정합 상태를 화면에서 바로 확인합니다' },
            { start: 32.8, end: 37.3, text: '도구 위치가 단면과 3D 화면에 함께 표시됩니다' },
            { start: 37.5, end: 41.8, text: 'HoloLens 2 확장은 같은 정보를 공간에 띄웁니다' },
            { start: 42, end: 47.8, text: 'SMCNavi: 6개 구강악안면 워크플로 구현·시연' },
            { start: 48, end: 53.8, text: 'HoloLens 팬텀 통합 시험 (2024–2025, 종료)' },
            { start: 54, end: 59.5, text: '2026년 OprNavi v0.1.0과 OmfsNavi로 재구성' }
          ]
        },
        en: {
          caption: 'One-minute film: 3D reconstruction (synthetic geometry) and real screens. Skull model BodyParts3D, © DBCLS, CC BY 4.0',
          alt: 'A 3D reconstruction of a phantom test room where a tracked tool points at a skull phantom and a monitor shows its position',
          cues: [
            { start: 0.5, end: 4.8, text: 'Surgical navigation — a phantom test setup' },
            { start: 5, end: 9.3, text: 'Images, patient, tools and spatial display were disconnected' },
            { start: 9.5, end: 13.8, text: 'Registration state and data flow were hard to inspect' },
            { start: 14, end: 18.5, text: 'An optical tracker reads the markers in real time' },
            { start: 18.7, end: 23.2, text: 'Image, patient, marker and instrument share one transform chain' },
            { start: 23.4, end: 27.9, text: 'The image model is registered to the phantom' },
            { start: 28.1, end: 32.6, text: 'Registration state is shown as feedback' },
            { start: 32.8, end: 37.3, text: 'The tool appears in both section and 3D views' },
            { start: 37.5, end: 41.8, text: 'A HoloLens 2 extension places it in space' },
            { start: 42, end: 47.8, text: 'SMCNavi: six oral and maxillofacial workflows, demonstrated' },
            { start: 48, end: 53.8, text: 'HoloLens phantom integration test (2024–2025, concluded)' },
            { start: 54, end: 59.5, text: 'Rebuilt in 2026 as OprNavi v0.1.0 and OmfsNavi' }
          ]
        }
      },
      // Web-only 3D figure (js/scenes/smcnavi.js); excluded from the PDF source digest.
      scene3d: {
        name: 'smcnavi',
        poster: 'assets/3d/smcnavi.webp',
        translations: {
          ko: { caption: '좌표 정합 체인 개념도(합성 형상): 트래커–환자 레퍼런스–CT 영상 좌표, 트래커–포인터–도구 끝 변환, 하악 마커로 추적하는 하악 운동을 보여 줍니다. HoloLens 오버레이(2024–2025)는 별도 PC 확장으로 연결했습니다.', alt: '팬텀 실험을 재현한 3D 개념도. 작업자가 두개골 모형에 추적 도구를 대고 상부 광학 추적기와 카트형 모니터가 연결된 구성' },
          en: { caption: 'Concept of the transform chain (synthetic geometry): tracker to patient reference to CT image frame, tracker to pointer to tool tip, and mandibular motion followed by a mandible marker. The HoloLens overlay (2024–2025) was connected through a separate PC extension.', alt: '3D concept of a phantom experiment with an operator holding a tracked tool at a skull model, an overhead optical tracker and a workstation cart' }
        }
      },
      translations: {
        ko: {
          title: '구강악안면 수술 내비게이션 (SMCNavi → OprNavi → OmfsNavi)',
          shortTitle: '수술 내비게이션',
          eyebrow: '수술 로보틱스·내비게이션 · 연구 프로토타입',
          thesis: '영상-환자 정합, 수술 도구 추적, 캘리브레이션을 SMCNavi에 통합하고, 그 결과를 HoloLens XR 수술 시각화까지 연결했습니다.',
          summary: 'DIGITRACK이 삼성서울병원과 연구 협력으로 개발한 SMCNavi 플랫폼과 HoloLens 확장입니다. 2026년 OprNavi v0.1.0을 거쳐 OmfsNavi(C++ 재구성)로 이어집니다.',
          problem: '구강악안면 내비게이션은 의료영상, 환자와 기구 좌표, 수술별 도구, 공간 표시가 한 흐름으로 맞아야 하지만 기능이 분절되면 정합 상태와 데이터 흐름을 검토하기 어렵습니다.',
          roleLabel: '3D 의료영상·수술내비게이션 개발자',
          role: '전체 소프트웨어 아키텍처를 설계하고 DICOM·3D 모델 로딩, MPR·3D 시각화, 광학 추적 SDK와 데이터 파이프라인, 영상·환자·마커·기구 좌표 변환, 환자 정합과 피드백, 마커·비표준·장기구 캘리브레이션, 6개 워크플로와 미러링, HoloLens–PC 통신·공간 표시·상호작용, 팬텀 통합 시험과 검증 도구의 주 구현을 맡았습니다. 개발은 사실상 단독으로 진행했으며, 2025년 8–9월에 미러 평면 정합을 구현했습니다. 2026년에는 공용 추적 서비스 안정화와 광학 추적 SDK v7.1.2 이전, 내비게이션 지연 측정 하네스 설계·계측을 이어가고 핸즈프리 조작 PoC(풋스위치·음성, 정합·Collect 같은 위험 명령 제외)를 만들었으며, 범용 케이스 기반 내비게이션 OprNavi v0.1.0(signed-distance 안전 마진, 끝점–표면 가이던스, 점별 잔차 RMSE, 정합 프리셋, 추적 녹화·재생, 트래커 SDK 선택·진단, 체크섬 manifest 설치본, 서비스 테스트 58개)과 OmfsNavi(Slicer 5.12.4·Qt 6·C++ loadable 모듈, 모듈 독립 추적과 기능별 준비 상태, 정합에 쓰지 않는 독립 확인점, plan.json v1 수술 계획 importer, CTest, 모의 백엔드)로 재구성했습니다. plan.json importer와 디지털 교합 워크플로우(수술 전 계획 앱)의 연계는 호환을 검증하지 않았습니다.',
          teamResult: 'DIGITRACK과 삼성서울병원 연구팀은 임상 워크플로와 요구사항 맥락, 수용 검토 기준, 통합 시연을 공동으로 검토했습니다.',
          evidence: '두 전체 길이 영상과 화면·좌표계·기구·팬텀 그림은 위치, 모델, 영상, 상호작용 데이터가 SMCNavi에서 HoloLens 경로까지 연결된 연구 프로토타입을 보여줍니다.',
          limitation: '설치본과 체크섬 manifest는 있으나 실물 정확도 시험과 장시간 안정성은 검증되지 않았습니다. 이 사례는 생산 배포, 실제 수술 사용, 임상 효능·안전성·정확도를 주장하지 않습니다.',
          collaboration: '연구진과 수술별 조작·표시 요구, 설치·사용 피드백과 평가 준비를 협의했습니다. 임상 시나리오와 연구 평가의 책임은 연구진에, 담당 소프트웨어의 구현·통합은 제 역할에 둡니다.',
          mediaAlt: 'HoloLens 2를 착용한 사용자의 시점과 팬텀 위 홀로그램, 추적 기구, MPR 화면이 이어지는 디지털 트윈 시연 영상.',
          mediaCaption: 'HoloLens 2 디지털 트윈과 추적 기구·영상 표시를 연결한 전체 길이 연구 프로토타입 시연입니다.',
          status: '프로토타입 · 진행 중',
          cardProblem: '의료영상·추적·정합·수술별 기능을 SMCNavi와 HoloLens 경로로 연결합니다.',
          cardOwnedRole: '전체 SW 아키텍처와 3D Slicer·추적·정합·캘리브레이션·HoloLens 통합을 주 구현했습니다.',
          cardEvidence: '두 전체 길이 영상과 승인된 UI·좌표계·기구·팬텀 파생본이 연구 프로토타입 근거입니다.',
          problemSummary: '분절된 영상·추적·정합·공간 표시를 하나의 검토 가능한 흐름으로 연결합니다.',
          ownedRole: 'SMCNavi와 HoloLens 확장의 전체 소프트웨어 아키텍처 및 주 구현을 맡았습니다.',
          verifiedEvidence: '전체 길이 SMCNavi·HoloLens 영상과 승인된 기술 파생본이 근거입니다.',
          visualAlt: 'SMCNavi와 HoloLens를 연결한 팬텀 기반 수술내비게이션 연구 프로토타입.',
          visualCaption: 'SMCNavi–HoloLens 전체 길이 연구 프로토타입 시연.'
        },
        en: {
          title: 'Oral and Maxillofacial Surgical Navigation (SMCNavi → OprNavi → OmfsNavi)',
          shortTitle: 'Surgical navigation',
          eyebrow: 'Surgical Robotics & Navigation · Research Prototype',
          thesis: 'Integrated image-to-patient registration, surgical instrument tracking, and calibration in SMCNavi, then carried the result into XR surgical visualization on HoloLens.',
          summary: 'The SMCNavi platform and HoloLens extension developed by DIGITRACK with Samsung Medical Center in a research collaboration. In 2026 it continued through OprNavi v0.1.0 into OmfsNavi, a C++ rebuild.',
          problem: 'Oral and maxillofacial navigation must align medical images, patient and instrument coordinates, procedure-specific tools, and spatial presentation in one flow; fragmented functions make registration state and data flow difficult to inspect.',
          roleLabel: '3D Medical Imaging · Surgical Navigation Developer',
          role: 'Designed the overall software architecture and served as the primary implementer for DICOM and 3D-model loading, MPR and 3D visualisation, the optical-tracker SDK and data pipeline, image/patient/marker/instrument transforms, patient registration and feedback, marker/non-standard/long-instrument calibration, six workflows and mirroring, HoloLens–PC communication and interaction, and phantom integration tests and verification tooling. I was effectively the sole developer, and implemented mirror-plane registration in August–September 2025. In 2026 I continued with a shared tracking service stabilisation, migration to tracker SDK v7.1.2, and the design and instrumentation of a navigation-latency measurement harness, built a hands-free control PoC (foot switch and voice, excluding risky commands such as registration and Collect), and rebuilt the work as OprNavi v0.1.0, a general case-based navigation (signed-distance safety margin, tip-to-surface guidance, per-point residual RMSE, registration presets, tracking record and replay, tracker SDK selection and diagnostics, checksum-manifest installer, 58 service tests), and OmfsNavi (Slicer 5.12.4, Qt 6, C++ loadable modules, module-independent tracking with per-feature readiness, an independent verification point not used for registration, a plan.json v1 surgical-plan importer, CTest, a mock backend). Compatibility of the plan.json importer with the digital occlusion workflow app (pre-operative planning) has not been verified.',
          teamResult: 'The DIGITRACK and Samsung Medical Center research team jointly reviewed the clinical-workflow and requirements context, acceptance criteria, and integration demonstrations.',
          evidence: 'Two full-length videos and interface, coordinate-frame, instrument, and phantom figures show a working research prototype carrying position, model, image, and interaction data from SMCNavi through the HoloLens path.',
          limitation: 'An installer with a checksum manifest exists, but accuracy testing on physical systems and long-duration stability have not been verified. This case does not claim production deployment, use in real surgery, or clinical efficacy, safety, or accuracy.',
          collaboration: 'I worked with researchers on procedure-specific controls and displays, installation feedback, and evaluation preparation. Researchers own the clinical scenarios and research evaluation; I own the assigned software implementation and integration.',
          mediaAlt: 'Digital-twin demonstration moving between a HoloLens 2 viewpoint, a hologram over a phantom, a tracked instrument, and MPR displays.',
          mediaCaption: 'Full-length research-prototype demonstration connecting the HoloLens 2 digital twin with tracked instruments and image presentation.',
          status: 'Prototype · Ongoing',
          cardProblem: 'Connect medical images, tracking, registration, and procedure workflows through the SMCNavi and HoloLens path.',
          cardOwnedRole: 'Primarily implemented the full software architecture across 3D Slicer, tracking, registration, calibration, and HoloLens integration.',
          cardEvidence: 'Two full-length videos and approved interface, coordinate, instrument, and phantom derivatives evidence the research prototype.',
          problemSummary: 'Connect fragmented imaging, tracking, registration, and spatial presentation in one inspectable flow.',
          ownedRole: 'Owned the overall software architecture and primary implementation of SMCNavi and the HoloLens extension.',
          verifiedEvidence: 'Full-length SMCNavi and HoloLens videos plus approved technical derivatives provide the evidence.',
          visualAlt: 'Phantom-based surgical-navigation research prototype connecting SMCNavi and HoloLens.',
          visualCaption: 'Full-length SMCNavi–HoloLens research-prototype demonstration.'
        }
      },
      storySections: [
        {
          key: 'smcnavi-overview',
          layout: 'wide',
          translations: {
            ko: { heading: 'SMCNavi 플랫폼 개요', body: 'SMCNavi는 DICOM·3D 모델 로딩, MPR·3D 시각화, 광학 추적, 환자 정합, 기구 캘리브레이션, 수술별 UI를 하나의 맞춤형 3D Slicer 데스크톱 플랫폼에 통합합니다. HoloLens 기능은 SMCNavi와 연결되는 별도 PC 확장으로 구현했습니다. 선행 내비게이션 참여는 2023년부터이며, SMCNavi 저장소의 본격 구현 기록은 2025년부터입니다. 연구진과 수술별 요구를 협의하고 모듈·설치 패키지·사용 안내로 연결했습니다.' },
            en: { heading: 'SMCNavi platform overview', body: 'SMCNavi integrates DICOM and 3D-model loading, MPR and 3D visualisation, optical tracking, patient registration, instrument calibration, and procedure-specific UI in one custom 3D Slicer desktop platform. The HoloLens work is a separate PC-side extension connected to SMCNavi. Participation in earlier navigation work dates to 2023, while the main SMCNavi repository implementation is recorded from 2025. I worked with researchers on procedure-specific requirements and carried them into modules, installation packages, and user guidance.' }
          },
          media: []
        },
        {
          key: 'smcnavi-workflows',
          layout: 'wide',
          translations: {
            ko: {
              heading: '6개 구강악안면 워크플로',
              body: '아래 기능은 소프트웨어로 구현·시연한 워크플로이며 임상 효능을 뜻하지 않습니다.',
              items: ['상악종양 제거술 내비게이션', '하악종양 제거술 내비게이션', '양악수술 내비게이션', '하악운동 트래킹', '골이식 위치설정', '광대·안와 골절 미러링']
            },
            en: {
              heading: 'Six oral and maxillofacial workflows',
              body: 'The following are implemented and demonstrated software workflows; they are not evidence of clinical efficacy.',
              items: ['Maxillary tumour-removal navigation', 'Mandibular tumour-removal navigation', 'Bimaxillary-surgery navigation', 'Mandibular-motion tracking', 'Bone-graft placement', 'Zygomatic-orbital fracture mirroring']
            }
          },
          media: [
            {
              id: 'surgical-navigation-smcnavi-features-01',
              type: 'video',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-smcnavi-features-01.mp4',
              preload: 'metadata',
              videoPolicy: {
                maxBytes: 100000000,
                targetDurationSeconds: 90.266667,
                toleranceSeconds: 0.2,
                width: 960,
                height: 720,
                codec: 'h264',
                requireNoAudio: true,
                requireFastStart: true
              },
              poster: {
                id: 'surgical-navigation-smcnavi-poster-01',
                type: 'image',
                status: 'approved',
                publicPath: 'assets/projects/surgical-navigation/surgical-navigation-smcnavi-poster-01.png'
              },
              translations: {
                ko: {
                  caption: 'SMCNavi에서 6개 구강악안면 워크플로가 전환·시연되는 전체 기능 소개 영상입니다.',
                  alt: 'SMCNavi 화면에서 종양 제거, 양악수술, 하악운동, 골이식, 골절 미러링 워크플로가 차례로 시연되는 영상.'
                },
                en: {
                  caption: 'Full feature video moving through six oral and maxillofacial workflows in SMCNavi.',
                  alt: 'Video moving through SMCNavi workflows for tumour removal, bimaxillary surgery, mandibular motion, bone-graft placement, and fracture mirroring.'
                }
              }
            },
            {
              id: 'surgical-navigation-smcnavi-ui-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-smcnavi-ui-01.png', width: 836, height: 508, callouts: [{ n: 1, x: 0.189, y: 0.331, translations: { ko: { label: '수술 유형 선택 UI' }, en: { label: 'Procedure-selection UI' } } }, { n: 2, x: 0.299, y: 0.758, translations: { ko: { label: '팬텀 위 추적 기구' }, en: { label: 'Tracked instrument on a phantom' } } }, { n: 3, x: 0.718, y: 0.217, translations: { ko: { label: 'HoloLens–PC 연결 화면' }, en: { label: 'HoloLens–PC connection view' } } }, { n: 4, x: 0.825, y: 0.561, translations: { ko: { label: '모니터 연결' }, en: { label: 'Connected monitor' } } }],
              translations: {
                ko: { caption: 'SMCNavi 통합 UI와 HoloLens–PC 연결 화면.', alt: '수술 유형 선택 UI, 팬텀에서 추적 기구를 사용하는 장면, HoloLens와 모니터 연결 화면을 묶은 그림.' },
                en: { caption: 'Integrated SMCNavi UI and HoloLens–PC connection view.', alt: 'Composite showing the procedure-selection UI, tracked instrument use on a phantom, HoloLens, and a connected monitor.' }
              }
            },
            {
              id: 'surgical-navigation-smcnavi-workflows-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-smcnavi-workflows-01.png',
              translations: {
                ko: { caption: '6개 구강악안면 소프트웨어 워크플로.', alt: '상악·하악 종양 제거, 양악수술, 하악운동, 골이식 위치설정, 광대·안와 골절 미러링 화면을 2×3으로 배치한 그림.' },
                en: { caption: 'Six oral and maxillofacial software workflows.', alt: 'Two-by-three composite of maxillary and mandibular tumour removal, bimaxillary surgery, mandibular motion, bone-graft placement, and zygomatic-orbital fracture mirroring.' }
              }
            }
          ]
        },
        {
          key: 'system-architecture',
          layout: 'wide',
          translations: {
            ko: { heading: 'SMCNavi–HoloLens 시스템 구조', body: '광학 추적 관측은 SMCNavi의 변환·정합·캘리브레이션과 수술 워크플로로 들어갑니다. 승인된 변환·영상·모델 데이터는 OpenIGTLink로 PC 확장에 연결되고, 렌더링과 상호작용은 Holographic Remoting을 통해 HoloLens 2와 오갑니다.' },
            en: { heading: 'SMCNavi–HoloLens system architecture', body: 'Optical-tracker observations enter SMCNavi\'s transforms, registration, calibration, and procedure workflows. Approved transform, image, and model data connect to the PC extension through OpenIGTLink; rendering and interaction travel between the extension and HoloLens 2 through Holographic Remoting.' }
          },
          media: [],
          diagram: {
            kind: 'system-flow',
            boundary: 'prototype',
            translations: {
              ko: { title: '추적 관측에서 HoloLens 상호작용까지', caption: '설명용 시스템 관계 다이어그램이며 사진·실험·임상 결과 근거가 아닙니다.', boundaryLabel: 'SMCNavi–HoloLens 경로 · 연구 프로토타입' },
              en: { title: 'From tracking observations to HoloLens interaction', caption: 'Explanatory system-relationship diagram; it is not photographic, experimental, or clinical-outcome evidence.', boundaryLabel: 'SMCNavi–HoloLens path · Research prototype' }
            },
            nodes: [
              { key: 'tracker', translations: { ko: { label: '광학 추적 장치', detail: '도구·마커 관측' }, en: { label: 'Optical tracker', detail: 'Tool and marker observations' } } },
              { key: 'smcnavi', translations: { ko: { label: 'SMCNavi', detail: '3D Slicer · 영상·모델 · 변환·정합·캘리브레이션 · 6개 워크플로' }, en: { label: 'SMCNavi', detail: '3D Slicer · images and models · transforms, registration, calibration · six workflows' } } },
              { key: 'openigtlink', translations: { ko: { label: 'OpenIGTLink', detail: '변환 및 승인된 영상·모델 데이터' }, en: { label: 'OpenIGTLink', detail: 'Transforms and approved image/model data' } } },
              { key: 'pc-extension', translations: { ko: { label: 'HoloLens PC 확장', detail: 'Unity · MRTK · 렌더링' }, en: { label: 'HoloLens PC extension', detail: 'Unity · MRTK · rendering' } } },
              { key: 'remoting', translations: { ko: { label: 'Holographic Remoting', detail: 'PC 렌더 스트림 · 입력 반환' }, en: { label: 'Holographic Remoting', detail: 'PC render stream · input return' } } },
              { key: 'hololens', translations: { ko: { label: 'HoloLens 2', detail: '공간 표시 · 상호작용' }, en: { label: 'HoloLens 2', detail: 'Spatial presentation · interaction' } } }
            ],
            edges: [
              { from: 'tracker', to: 'smcnavi', direction: 'forward', translations: { ko: { label: '도구·마커 관측' }, en: { label: 'Tool and marker observations' } } },
              { from: 'smcnavi', to: 'openigtlink', direction: 'bidirectional', translations: { ko: { label: '변환·영상·모델' }, en: { label: 'Transforms, images, models' } } },
              { from: 'openigtlink', to: 'pc-extension', direction: 'bidirectional', translations: { ko: { label: '연결 데이터' }, en: { label: 'Connected data' } } },
              { from: 'pc-extension', to: 'remoting', direction: 'bidirectional', translations: { ko: { label: '렌더링·입력' }, en: { label: 'Rendering and input' } } },
              { from: 'remoting', to: 'hololens', direction: 'bidirectional', translations: { ko: { label: '홀로그램·상호작용' }, en: { label: 'Holograms and interaction' } } }
            ]
          }
        },
        {
          key: 'registration-calibration',
          layout: 'grid',
          translations: {
            ko: {
              heading: '추적·정합·캘리브레이션',
              body: '환자·기구와 영상 모델 사이의 변환 경로를 명시적으로 구성하고 각 단계의 입력과 피드백을 검토할 수 있게 했습니다.',
              items: ['광학 추적 SDK 연결과 실시간 도구·마커 데이터 파이프라인', '영상·환자·마커·기구 좌표계 사이의 변환 체인', '환자 정합과 정합 상태 피드백', '환자·기구 마커 캘리브레이션', '비표준 기구와 장기구 캘리브레이션', '미러 평면 정합과 피봇점 설정', '2026 안정화: 화면들이 함께 쓰는 공용 추적 서비스와 트래커 SDK v7.1.2 이전', '2026 안정화: 내비게이션 지연을 단계별로 재는 측정 하네스 설계·계측(결과 수치는 주장하지 않음)']
            },
            en: {
              heading: 'Tracking, registration, and calibration',
              body: 'Built explicit transform paths between the patient, instruments, and image models so the inputs and feedback at each stage could be inspected.',
              items: ['Optical-tracker SDK integration and the live tool/marker data pipeline', 'Transform chain across image, patient, marker, and instrument frames', 'Patient registration and registration-state feedback', 'Patient and instrument marker calibration', 'Non-standard and long-instrument calibration', 'Mirror-plane registration with pivot-point setting', '2026 stabilisation: a shared tracking service used across screens, and migration to tracker SDK v7.1.2', '2026 stabilisation: design and instrumentation of a stage-by-stage navigation-latency measurement harness (no latency results claimed)']
            }
          },
          media: [
            {
              id: 'surgical-navigation-gallery-02',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-gallery-02.png',
              translations: {
                ko: { caption: '좌표계 관계 — 광학 추적 장치 기준의 환자 마커·프로브 마커 변환.', alt: '광학 추적 장치 기준으로 환자 마커와 프로브 마커 좌표 변환을 설명하는 개념도.' },
                en: { caption: 'Coordinate frames: patient-marker and probe-marker transforms relative to the optical tracker.', alt: 'Concept diagram of patient-marker and probe-marker transforms relative to the optical tracker.' }
              }
            },
            {
              id: 'surgical-navigation-gallery-03',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-gallery-03.png',
              translations: {
                ko: { caption: '비표준·장기구 캘리브레이션에 사용한 패시브 마커 어댑터 장착 기구.', alt: '반사 마커 네 개가 달린 어댑터를 장착한 길이가 긴 수술 기구 사진.' },
                en: { caption: 'Instrument with a passive-marker adapter used for non-standard and long-instrument calibration.', alt: 'Long surgical instrument fitted with an adapter carrying four reflective markers.' }
              }
            },
            {
              id: 'surgical-navigation-bench-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-bench-01.png',
              translations: {
                ko: { caption: '광학 추적 장치, SMCNavi, 두개골 팬텀을 연결한 공개 안전 벤치 프레임.', alt: '광학 추적 장치, 모니터, 두개골 팬텀, 추적 기구가 함께 보이는 벤치 시연 프레임.' },
                en: { caption: 'Public-safe bench frame connecting the optical tracker, SMCNavi, and a skull phantom.', alt: 'Bench demonstration frame showing an optical tracker, monitor, skull phantom, and tracked instrument.' }
              }
            }
          ]
        },
        {
          key: 'hololens-interface',
          layout: 'grid',
          translations: {
            ko: {
              heading: 'HoloLens 공간 인터페이스 (2024–2025, 종료)',
              body: 'SMCNavi가 소유한 정합·워크플로 상태를 별도 PC 확장에서 렌더링하고 HoloLens 2의 공간 표시와 상호작용으로 연결했습니다. HoloLens 경로는 2024–2025년에 진행했고 종료되었습니다.',
              items: ['OpenIGTLink를 통한 변환과 승인된 영상·모델 데이터 교환', 'Unity·MRTK 기반 PC 렌더링과 공간 배치', 'Holographic Remoting을 통한 HoloLens 2 표시', 'HoloLens 상호작용 입력의 PC 확장 반환', '광학 추적·SMCNavi·HoloLens 팬텀 통합 시험', '2025.11–2026.01 Galaxy XR WebRTC 미러링 실험(화면 캡처 → H.264 하드웨어 인코딩 → WebRTC → Unity; 지연 수치 미주장)']
            },
            en: {
              heading: 'HoloLens spatial interface (2024–2025, ended)',
              body: 'Rendered SMCNavi-owned registration and workflow state in a separate PC extension and connected it to HoloLens 2 spatial presentation and interaction. The HoloLens path ran in 2024–2025 and has ended.',
              items: ['Transform and approved image/model exchange through OpenIGTLink', 'PC rendering and spatial placement with Unity and MRTK', 'HoloLens 2 presentation through Holographic Remoting', 'Return of HoloLens interaction input to the PC extension', 'Phantom integration tests across optical tracking, SMCNavi, and HoloLens', 'Nov 2025 – Jan 2026: Galaxy XR WebRTC mirroring experiment (screen capture → H.264 hardware encoding → WebRTC → Unity; no latency figures claimed)']
            }
          },
          media: [
            {
              id: 'surgical-navigation-gallery-05',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-gallery-05.png',
              translations: {
                ko: { caption: 'HoloLens 공간 표시와 손·시선 상호작용 토글.', alt: 'HoloLens에서 두개골 홀로그램과 손 추적·시선 추적 토글 패널을 함께 보여주는 화면.' },
                en: { caption: 'HoloLens spatial presentation with hand- and eye-interaction toggles.', alt: 'HoloLens view showing a skull hologram with hand-tracking and eye-tracking toggle controls.' }
              }
            },
            {
              id: 'surgical-navigation-gallery-06',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/surgical-navigation/surgical-navigation-gallery-06.png',
              translations: {
                ko: { caption: 'HoloLens, 광학 추적, 두개골 팬텀을 함께 연결한 통합 시연.', alt: 'HoloLens를 착용한 사용자가 광학 추적 장치 앞에서 팬텀에 기구를 맞추는 장면.' },
                en: { caption: 'Integration demonstration connecting HoloLens, optical tracking, and a skull phantom.', alt: 'User wearing HoloLens aligning an instrument on a phantom in front of the optical tracker.' }
              }
            }
          ]
        },
        {
          key: 'navigation-lineage',
          layout: 'wide',
          translations: {
            ko: {
              heading: '2026 — SMCNavi 안정화에서 OprNavi·OmfsNavi로',
              body: 'SMCNavi 이후 2026년에는 추적 서비스 안정화와 조작 PoC를 거쳐 범용 케이스 기반 내비게이션 OprNavi v0.1.0을 만들었고, 이를 C++ 기반 OmfsNavi로 재구성하고 있습니다. 회사 업무이며 이 사례는 제품 배포나 임상 사용을 주장하지 않습니다.',
              items: ['공용 추적 서비스 안정화, 광학 추적 SDK v7.1.2 이전', '핸즈프리 조작 PoC: 풋스위치·음성(정합·Collect 같은 위험 명령 제외)', 'OprNavi v0.1.0: 범용 케이스 기반 내비게이션, signed-distance 안전 마진, 끝점–표면 가이던스', 'OprNavi: 점별 잔차 RMSE, 정합 프리셋, 추적 녹화·재생, 트래커 SDK 선택·진단', 'OprNavi: 체크섬 manifest 설치본, 서비스 테스트 58개', 'OmfsNavi: Slicer 5.12.4·Qt 6·C++ loadable 모듈, 모듈 독립 추적과 기능별 준비 상태', 'OmfsNavi: 정합에 쓰지 않는 독립 확인점, plan.json v1 수술 계획 importer(디지털 교합 워크플로우(수술 전 계획 앱)와의 연계는 호환 미검증), CTest, 모의 백엔드']
            },
            en: {
              heading: '2026 — From SMCNavi stabilisation to OprNavi and OmfsNavi',
              body: 'After SMCNavi, 2026 work moved through tracking-service stabilisation and a control PoC to OprNavi v0.1.0, a general case-based navigation, which is now being rebuilt as the C++-based OmfsNavi. This is company work, and the case does not claim product deployment or clinical use.',
              items: ['Shared tracking service stabilisation, tracker SDK v7.1.2 migration', 'Hands-free control PoC: foot switch and voice (risky commands such as registration and Collect excluded)', 'OprNavi v0.1.0: general case-based navigation, signed-distance safety margin, tip-to-surface guidance', 'OprNavi: per-point residual RMSE, registration presets, tracking record and replay, tracker SDK selection and diagnostics', 'OprNavi: checksum-manifest installer, 58 service tests', 'OmfsNavi: Slicer 5.12.4, Qt 6, C++ loadable modules, module-independent tracking with per-feature readiness', 'OmfsNavi: independent verification point not used for registration, plan.json v1 surgical-plan importer (compatibility with the digital occlusion workflow app (pre-operative planning) unverified), CTest, mock backend']
            }
          },
          media: []
        }
      ],
      blocks: [],
      links: []
    }),
    project({
      slug: 'mandibular-fracture', tier: 'surgical-robotics', period: '2021.12 – 2023.02', evidenceState: 'verified', lifecycleState: 'completed',
      capabilityKeys: ['registration', 'medical-navigation'], route: 'projects/mandibular-fracture/',
      tech: ['Python', 'Open3D', 'OpenCV', 'SciPy', 'PCA', 'ICP', 'CLPSO', '3D Slicer'],
      media: {
        lead: { id: 'mandibular-fracture-lead-01', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-lead-01.png', width: 1032, height: 774, callouts: [{ n: 1, x: 0.523, y: 0.329, translations: { ko: { label: '표면 거리 맵' }, en: { label: 'Surface distance map' } } }, { n: 2, x: 0.136, y: 0.426, translations: { ko: { label: '골절 단면' }, en: { label: 'Fracture section' } } }, { n: 3, x: 0.306, y: 0.329, translations: { ko: { label: '부피 중첩 오차' }, en: { label: 'Volume overlap error' } } }, { n: 4, x: 0.208, y: 0.672, translations: { ko: { label: '골절·치아 조건별 맵' }, en: { label: 'Maps by fracture and tooth condition' } } }] },
        references: [{ id: 'mandibular-publication', type: 'publication', status: 'approved', publicPath: 'https://link.springer.com/article/10.1007/s10278-024-01014-z' }],
        gallery: [
          { id: 'mandibular-fracture-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-gallery-01.png', translations: { ko: { caption: '치아 랜드마크 추출 — 상악 정렬·치열궁 곡선·단면·중심구·설측 교두', alt: '상악 모델 정렬, 치열궁 피팅, 수직 단면, 그래프 피크, 중심구와 설측 교두 추출 과정 그림' }, en: { caption: 'Dental landmark extraction: maxilla alignment, arch-line fit, slicing, central groove, and lingual cusp', alt: 'Figure showing maxilla alignment, arch-line fitting, perpendicular slicing, graph peaks, and central-groove and lingual-cusp extraction' } } },
          { id: 'mandibular-fracture-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-gallery-02.png', translations: { ko: { caption: '골절편의 일반 위치 맞춤 — 치열궁 정렬·골절면 특징·중첩 오차', alt: '상악 치열궁에 맞춘 두 하악골 골절편, 협측 교두 추출, 골절면 특징점과 비틀림·부피 중첩 오차 그림' }, en: { caption: 'General positioning of fracture segments: arch alignment, fracture-surface features, and overlap error', alt: 'Figure of two mandibular segments aligned to the maxillary arch, buccal-cusp extraction, fracture-section features, and twisting and volume-overlap error' } } },
          { id: 'mandibular-fracture-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-gallery-03.png', translations: { ko: { caption: '다양한 골절·치아 조건의 표면 거리 맵 — 10–4 분할, 11–3 분할, 치아 2개 결손', alt: '세 가지 골절·결손 조건에서 정복 모델의 표면 거리 맵' }, en: { caption: 'Surface-distance maps for different fracture and tooth conditions: 10–4 split, 11–3 split, two missing teeth', alt: 'Surface-distance maps of the reduction model in three fracture and tooth-loss conditions' } } },
          { id: 'mandibular-fracture-gallery-04', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-gallery-04.png', translations: { ko: { caption: '치열궁 기반 하악 분절 정렬(ACCAS 2022 발표)', alt: '상악 치열궁을 거울 대칭해 두 하악 분절을 정렬하는 개념도' }, en: { caption: 'Arch-line-based alignment of mandibular segments (ACCAS 2022)', alt: 'Concept figure aligning two lower segments to the mirrored upper arch' } } },
          { id: 'mandibular-fracture-gallery-05', type: 'image', status: 'approved', publicPath: 'assets/projects/mandibular-fracture/mandibular-fracture-gallery-05.png', translations: { ko: { caption: 'ACCAS 2022(태국 콘캔) 발표 현장', alt: 'ACCAS 2022 학회 배너 앞에 선 발표자' }, en: { caption: 'Presenting at ACCAS 2022, Khon Kaen', alt: 'Presenter standing in front of the ACCAS 2022 conference banner' } } },
        ]
      },
      pdf: { ko: 'assets/pdfs/mandibular-fracture-ko.pdf', en: 'assets/pdfs/mandibular-fracture-en.pdf' },
      pdfSequence: {
        middle: ['clinical-question', 'research-pipeline', 'published-evidence', 'research-boundary'],
        evidenceId: 'mandibular-fracture-lead-01',
        diagram: {
          kind: 'optimization-loop',
          translations: {
            ko: { title: '교합 제약 기반 최적화 검증 루프', nodes: ['교합 표적', '특징·표면', '최적화·시뮬레이션', '실험·논문'] },
            en: { title: 'Occlusion-constrained optimization loop', nodes: ['Occlusion target', 'Features and surfaces', 'Optimization and simulation', 'Experiments and paper'] }
          }
        }
      },
      relatedProjectSlugs: ['digital-occlusion-workflow'],
      links: [{ href: 'https://link.springer.com/article/10.1007/s10278-024-01014-z', translations: { ko: { label: '게재 논문' }, en: { label: 'Publication' } } }],
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          tags: ['Python', 'Open3D', 'PCA', 'ICP', 'CLPSO', '3D Slicer'],
          brief: {
            problem: ['정복 위치 후보가 여럿', '교합을 반영한 재현 가능한 표적 부재'],
            did: ['교합 기반 정복 표적 정의', '특징점·최적화·시뮬레이터 설계', '실험·분석·논문 공동 리드'],
            result: ['JIIM 2024 (SCIE Q1) 공동 제1저자'],
            team: ['ACCAS 2022·국내 학회 발표', '2023 우수논문상']
          },
          points: ['치아 랜드마크·골절 단면 특징점 추출', '상악 치열궁 기준 골절편 초기 정렬', 'CLPSO로 골절편 위치 최적화', '표면 거리 맵으로 정복 결과 비교'],
          sceneCaption: '골절편 정복 최적화 개념도(합성 형상)'
        },
        en: {
          tags: ['Python', 'Open3D', 'PCA', 'ICP', 'CLPSO', '3D Slicer'],
          brief: {
            problem: ['Many plausible reductions', 'No reproducible occlusion-based target'],
            did: ['Defined occlusion as the reduction target', 'Designed features, optimizer, and simulator', 'Co-led experiments, analysis, and paper'],
            result: ['JIIM 2024 (SCIE Q1), joint first author'],
            team: ['ACCAS 2022 and domestic talks', '2023 best-paper award']
          },
          points: ['Tooth landmarks and fracture-surface features', 'Initial alignment to the maxillary arch', 'Fragment pose optimization with CLPSO', 'Surface-distance maps to compare reductions'],
          sceneCaption: 'Fragment reduction optimization concept (synthetic geometry)'
        }
      },
      // Web-only one-minute film (scripts/film/); excluded from the PDF source digest.
      film: {
        path: 'assets/films/mandibular-fracture.mp4',
        poster: 'assets/films/mandibular-fracture.webp',
        durationSeconds: 60,
        ko: {
          caption: '1분 소개 영상: 3D 재현(합성 형상)과 실제 화면. 두개골 모델 BodyParts3D, © DBCLS, CC BY 4.0',
          alt: '연구실 작업대에서 부러진 하악 모형의 골절편을 상악 치열에 맞추고 표면 거리를 비교하는 3D 재현 영상',
          cues: [
            { start: 0.5, end: 4.8, text: '하악골 골절 정복 계획' },
            { start: 5, end: 9.3, text: '골절편을 맞출 위치 후보는 여럿입니다' },
            { start: 9.5, end: 13.8, text: '교합을 반영한 재현 가능한 표적이 없었습니다' },
            { start: 14, end: 18.5, text: '치아 랜드마크를 추출합니다' },
            { start: 18.7, end: 23.2, text: '골절 단면의 특징점도 찾습니다' },
            { start: 23.4, end: 27.9, text: '상악 치열궁을 기준으로 골절편을 초기 정렬합니다' },
            { start: 28.1, end: 32.6, text: 'CLPSO로 골절편 위치를 최적화합니다' },
            { start: 32.8, end: 37.3, text: '표면 거리 맵으로 정복 결과를 비교합니다' },
            { start: 37.5, end: 41.8, text: '정복 표적은 교합을 기준으로 정의했습니다' },
            { start: 42, end: 47.8, text: '특징점, 최적화, 시뮬레이터를 설계했습니다' },
            { start: 48, end: 53.8, text: '실험, 분석, 논문을 공동으로 이끌었습니다' },
            { start: 54, end: 59.5, text: 'JIIM 2024 (SCIE Q1) 공동 제1저자' }
          ]
        },
        en: {
          caption: 'One-minute film: 3D reconstruction (synthetic geometry) and real screens. Skull model BodyParts3D, © DBCLS, CC BY 4.0',
          alt: 'A 3D reconstruction of a lab bench where a fractured mandible model is fitted to the upper teeth and surface distances are compared',
          cues: [
            { start: 0.5, end: 4.8, text: 'Mandibular fracture reduction planning' },
            { start: 5, end: 9.3, text: 'A fragment can be placed in many candidate positions' },
            { start: 9.5, end: 13.8, text: 'There was no reproducible, occlusion-based target' },
            { start: 14, end: 18.5, text: 'Tooth landmarks are extracted' },
            { start: 18.7, end: 23.2, text: 'Feature points on the fracture surface are found too' },
            { start: 23.4, end: 27.9, text: 'Fragments are first aligned to the maxillary arch' },
            { start: 28.1, end: 32.6, text: 'CLPSO then optimizes the fragment position' },
            { start: 32.8, end: 37.3, text: 'Surface distance maps compare the reductions' },
            { start: 37.5, end: 41.8, text: 'The reduction target is defined by occlusion' },
            { start: 42, end: 47.8, text: 'I designed the features, optimization and simulator' },
            { start: 48, end: 53.8, text: 'I co-led the experiments, analysis and paper' },
            { start: 54, end: 59.5, text: 'JIIM 2024 (SCIE Q1), co-first author' }
          ]
        }
      },
      // Web-only 3D figure (js/scenes/ms-frac.js); excluded from the PDF source digest.
      scene3d: {
        name: 'ms-frac',
        poster: 'assets/3d/ms-frac.webp',
        translations: {
          ko: { caption: '골절편 정복 최적화 개념도(합성 형상): 치아·골절 단면 특징점, 골절편 위치 최적화, 교합 기준 정복, 표면 거리 비교 순서입니다.', alt: '합성 하악골 모델에서 골절편이 상악 치열을 기준으로 제자리에 맞춰진 뒤 표면 거리를 색 지도로 비교하는 3D 개념도' },
          en: { caption: 'Concept of fragment reduction optimization (synthetic geometry): tooth and fracture-surface features, fragment pose optimization, occlusion-based reduction, then a surface-distance check.', alt: '3D concept in which the fracture fragment of a synthetic mandible is moved into place against the upper dentition and its surface distance is compared on a colour map' }
        }
      },
      translations: {
        ko: {
          title: '하악골 골절 정복 최적화', shortTitle: '하악골 골절 정복', eyebrow: '수술 로보틱스·내비게이션 · 검증된 연구',
          thesis: '모호한 임상 문제를 검증 가능한 3D 정합과 최적화 문제로 바꿉니다.',
          summary: '치아 특징점과 골절 단면을 이용해 하악골 골절편 위치를 최적화하는 수술계획 시뮬레이터와 실험 파이프라인을 구성했습니다.',
          problem: '기하학적으로 가능한 여러 정복 위치 중 교합 관계를 반영하는 재현 가능한 표적이 필요했습니다.',
          role: '문제 정의, 특징·최적화 설계, 시뮬레이터, 실험·분석, 논문으로 이어지는 연구 파이프라인을 공동으로 리드했고 공동 제1저자로 참여했습니다.',
          teamResult: '공동 연구팀은 국제·국내 학술대회 발표, 수상, 동료심사 논문을 남겼습니다.',
          evidence: 'ACCAS 2022 발표, 2022 국내 학술대회 발표, 2023 우수논문상, 2024 Q1 SCIE 동료심사 논문, 정량 실험이 근거입니다.',
          limitation: '공개 근거는 게재 논문 그림과 발표 자료이며 임상 적용이나 단독 제1저자를 주장하지 않습니다.',
          collaboration: '임상 문제 해석, 알고리즘, 실험 설계, 논문 작성을 공동 연구로 수행했습니다.',
          mediaAlt: '골절 전 하악골과 정복 모델 사이의 표면 거리 맵 6개 패널.', mediaCaption: '골절 전 하악골과 정복 모델 사이의 표면 거리 맵입니다(게재 논문 그림 3 일부).',
          status: '검증됨 · 완료', cardProblem: '모호한 정복 위치를 검증 가능한 3D 최적화 문제로 정의했습니다.', cardOwnedRole: '문제 정의부터 실험·논문까지 공동 리드했습니다.', cardEvidence: '게재 논문 그림·학회 발표·Q1 SCIE 논문·정량 실험.', problemSummary: '교합 제약을 반영한 재현 가능한 정복 표적을 정의합니다.', ownedRole: '연구 파이프라인을 공동 리드한 공동 제1저자입니다.', verifiedEvidence: '학술대회 발표, 수상, Q1 SCIE 논문 그림, 정량 실험.', visualAlt: '하악골 정복 표면 거리 맵.', visualCaption: '표면 거리 맵(논문 그림 3 일부).'
        },
        en: {
          title: 'Mandibular Fracture Reduction Optimization', shortTitle: 'Mandibular Fracture Optimization', eyebrow: 'Surgical Robotics & Navigation · Verified Research',
          thesis: 'Convert an ambiguous clinical problem into a testable 3D registration and optimization problem.',
          summary: 'Built a surgical-planning simulator and experiment pipeline that optimizes mandibular fragment pose using dental features and fracture surfaces.',
          problem: 'Many geometrically plausible reductions existed; the planning target needed a reproducible constraint grounded in occlusion.',
          role: 'Jointly led the research pipeline across problem definition, feature and optimization design, simulator, experiments and analysis, and paper, serving as a co-first author.',
          teamResult: 'The joint research team produced international and domestic presentations, an award, and a peer-reviewed publication.',
          evidence: 'ACCAS 2022, a 2022 domestic conference, a 2023 best-paper award, a 2024 Q1 SCIE peer-reviewed paper, and quantitative experiments provide the evidence.',
          limitation: 'Public evidence is the published figures and presentation material; no clinical use or sole first authorship is claimed.',
          collaboration: 'Clinical interpretation, algorithm design, experiment design, and writing were conducted as joint research.',
          mediaAlt: 'Six-panel surface-distance map between the pre-fracture mandible and the reduction model.', mediaCaption: 'Surface-distance maps between the pre-fracture mandible and the reduction model (part of Fig. 3 in the published paper).',
          status: 'Verified · Completed', cardProblem: 'Frame an ambiguous reduction as a testable 3D optimization problem.', cardOwnedRole: 'Jointly led the pipeline from problem framing through experiments and paper.', cardEvidence: 'Published figures, conference presentation, Q1 SCIE paper, and quantitative experiments.', problemSummary: 'Use occlusion constraints to define a reproducible reduction target.', ownedRole: 'Jointly led the research pipeline and served as a co-first author.', verifiedEvidence: 'Conference presentations, award, Q1 SCIE paper figures, and quantitative experiments.', visualAlt: 'Mandibular reduction surface-distance maps.', visualCaption: 'Surface-distance maps (part of paper Fig. 3).'
        }
      },
      blocks: [
        { key: 'clinical-question', type: 'text', translations: { ko: { heading: '문제 정의', body: '교합 관계를 재현 가능한 정복 표적으로 정의했습니다.' }, en: { heading: 'Problem definition', body: 'Defined occlusion as a reproducible target for fracture reduction.' } } },
        { key: 'research-pipeline', type: 'list', translations: { ko: { heading: '연구 파이프라인', items: ['특징 설계', '최적화', '시뮬레이터', '실험·분석', '논문'] }, en: { heading: 'Research pipeline', items: ['Feature design', 'Optimization', 'Simulator', 'Experiments and analysis', 'Paper'] } } },
        { key: 'published-evidence', type: 'evidence', translations: { ko: { heading: '공개 근거', body: '발표, 수상, 정량 실험, 동료심사 논문을 서로 구분해 제시합니다.' }, en: { heading: 'Published evidence', body: 'Separate presentations, award, quantitative experiments, and the peer-reviewed publication.' } } },
        { key: 'research-boundary', type: 'limitation', translations: { ko: { heading: '연구 경계', body: '준비된 데이터셋의 연구 결과이며 일상 임상 사용을 주장하지 않습니다.' }, en: { heading: 'Research boundary', body: 'Prepared-dataset results do not establish routine clinical use.' } } }
      ]
    }),
    project({
      slug: 'digital-occlusion-workflow',
      tier: 'surgical-robotics',
      period: '2026.03 – present',
      evidenceState: 'ongoing',
      lifecycleState: 'research',
      capabilityKeys: ['medical-navigation', 'registration'],
      route: 'projects/digital-occlusion-workflow/',
      tech: ['3D Slicer', 'C++', 'Qt 6', 'Python', 'VTK', 'PyBullet', 'SOFA', 'ONNX Runtime', 'CTest', 'NSIS'],
      media: {
        lead: {
          id: 'digital-occlusion-workflow-demo-01',
          type: 'video',
          status: 'approved',
          publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-demo-01.mp4',
          preload: 'none',
          videoPolicy: {
            maxBytes: 20971520,
            targetDurationSeconds: 31,
            toleranceSeconds: 0.2,
            width: 960,
            height: 460,
            frameRate: 24,
            codec: 'h264',
            pixelFormat: 'yuv420p',
            requireNoAudio: true,
            requireFastStart: true
          }
        },
        video: {
          id: 'digital-occlusion-workflow-demo-01',
          type: 'video',
          status: 'approved',
          publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-demo-01.mp4',
          preload: 'none'
        },
        poster: {
          id: 'digital-occlusion-workflow-poster-01',
          type: 'image',
          status: 'approved',
          publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-poster-01.png'
        },
        gallery: []
      },
      pdf: {
        ko: 'assets/pdfs/digital-occlusion-workflow-ko.pdf',
        en: 'assets/pdfs/digital-occlusion-workflow-en.pdf'
      },
      pdfSequence: {
        middle: ['integrated-workflow', 'user-centered-decisions', 'system-architecture', 'verification-boundary'],
        evidenceId: 'digital-occlusion-workflow-demo-01',
        diagrams: [
          { storySectionKey: 'integrated-workflow' },
          { storySectionKey: 'system-architecture' }
        ],
        figureIds: [
          'digital-occlusion-workflow-landmark-01',
          'digital-occlusion-workflow-occlusion-01',
          'digital-occlusion-workflow-evaluation-01'
        ]
      },
      relatedProjectSlugs: ['mandibular-fracture'],
      storySections: [
        {
          key: 'redesign-background',
          layout: 'wide',
          placement: 'before-standard',
          translations: {
            ko: {
              heading: '왜 다시 설계했는가',
              body: '2023.04–2023.12 유지보수·검증을 담당했던 이전 애플리케이션에서는 특징점 추출이 별도 도구로 분리되어 모델 확대·축소와 이동, 참고 사진 대조가 불편했습니다. 교합은 필요한 여러 시점을 함께 보기 어려웠고 저장·불러오기가 작업 흐름과 분리되어 있었습니다. 악안면 특징점을 활용하지 못했고 결과를 읽는 평가 화면도 충분히 설계되지 않았습니다. 임상 지식과 일부 협업 알고리즘은 이어받되, 2026.03부터 애플리케이션 구조와 워크플로우를 다시 설계했습니다. 그 사이 2025.09–10에는 이전 v1 교합 시뮬레이터를 저장소와 배포 묶음으로 정리하며 빌드·오류 수정, 6-DOF 변환 도구와 평가 유틸리티를 맡았고, 이 경험이 재구축의 출발점이 되었습니다. 2026.04에는 구강 스캔 특징점 주석 PoC 도구(PySide6·VTK)를 만들어 이 워크플로우에 들어가는 특징점 데이터 작성을 지원했습니다. 키보드 단축키의 불편은 재설계 배경이지만 현재 버전에서 개선했다고 주장하지 않습니다. 2026년 협의에서는 병원이 정의한 특징점을 원본 STL 좌표로 주고받는 형식과 주석·모델 학습·앱 통합의 책임을 구분했습니다. 재설계 시작은 3월, 새 저장소의 최초 커밋은 4월로 서로 다른 시점입니다.'
            },
            en: {
              heading: 'Why the workflow was redesigned',
              body: 'In the earlier application that I maintained and validated from 2023.04 to 2023.12, landmark extraction was separated into another tool, making zoom, pan, and reference-image comparison awkward. Occlusion lacked the views needed for simultaneous comparison, while save/load sat outside the working flow. Maxillofacial landmarks were not used and the evaluation screen was under-designed. Clinical knowledge and some collaborative algorithms carry forward, but the application structure and workflow have been redesigned since 2026.03. In between, during 2025.09–10, I organised the earlier v1 occlusion simulator into a repository and release bundle, handling build and crash fixes, a 6-DOF transform tool, and an evaluation utility; that work became the starting point for the rebuild. In 2026.04 I built a proof-of-concept oral-scan landmark annotation tool (PySide6 and VTK) that supports preparing the landmark data fed into this workflow. Awkward keyboard shortcuts remain background context; this case does not claim that shortcut design was improved. The 2026 discussions distinguished hospital-defined landmarks in the original STL coordinate frame and the responsibilities for annotation, model training, and application integration. Redesign began in March; the new repository starts in April.'
            }
          }
        },
        {
          key: 'integrated-workflow',
          layout: 'wide',
          placement: 'before-standard',
          translations: {
            ko: {
              heading: '한 앱으로 연결한 7단계 워크플로우',
              body: '데이터 준비부터 평가와 내보내기까지 프로젝트 상태가 한 흐름 안에서 이어집니다.',
              items: [
                '원본 STL 4개(두개·상악, 하악, 상·하악 스캔 치아) → 작업 모델 합성',
                '치아 특징점 30개(상악 15개·하악 15개)와 악안면 특징점 30개 입력·가시화',
                '특징점 기반 해부학적 좌표계 구성',
                '자동 교합, 6-DOF 미세 조정, 피봇 회전',
                '접촉 상태와 거리 가시화',
                '조기접촉 가상 절삭(그라인딩) 후 재교합·재평가 루프',
                'Midline·Overjet·Overbite 목표값 지표',
                'FH·정중시상·관상 평면 축 기준 악궁 중점 6-DOF 미세 조정',
                'RMSE·Gap·FRE 평가, 적합/검토 필요 판정 요약',
                '프로젝트 저장과 PNG·CSV·HTML 리포트 내보내기'
              ]
            },
            en: {
              heading: 'A seven-stage workflow in one application',
              body: 'Project state remains connected from data preparation through evaluation and export.',
              items: [
                'Four source STLs (skull and maxilla, mandible, upper and lower scanned teeth) → composed working models',
                'Enter and visualize 30 dental landmarks (15 upper and 15 lower) plus 30 maxillofacial landmarks',
                'Construct anatomical frames from the landmarks',
                'Run automatic occlusion, 6-DOF fine adjustment, and pivot rotation',
                'Visualize contact state and distance',
                'Re-occlude and re-evaluate after virtual grinding of premature contacts',
                'Target-value metrics for Midline, Overjet, and Overbite',
                'Arch-centre 6-DOF fine adjustment on FH, midsagittal, and coronal plane axes',
                'Evaluate RMSE, Gap, and FRE, with a fit / review-needed summary',
                'Save the project and export PNG, CSV, and HTML reports'
              ]
            }
          },
          diagram: {
            kind: 'system-flow',
            boundary: 'research-validation',
            translations: {
              ko: { title: '데이터 준비에서 평가까지', caption: '현재 구현된 7단계 디지털 교합 작업 흐름입니다.', boundaryLabel: '현재 구현 · 연구진 검증 중' },
              en: { title: 'Data preparation through evaluation', caption: 'The seven-stage digital-occlusion workflow implemented in the current build.', boundaryLabel: 'Implemented scope · Under researcher validation' }
            },
            nodes: [
              { key: 'prep', translations: { ko: { label: '모델 준비', detail: '원본 STL 4개 → 작업 모델' }, en: { label: 'Model preparation', detail: 'Four STLs → working models' } } },
              { key: 'landmarks', translations: { ko: { label: '특징점', detail: '치아 30개 · 악안면 30개' }, en: { label: 'Landmarks', detail: '30 dental · 30 maxillofacial' } } },
              { key: 'frame', translations: { ko: { label: '해부학 좌표계', detail: '특징점 기반 기준 구성' }, en: { label: 'Anatomical frame', detail: 'Landmark-based reference' } } },
              { key: 'occlusion', translations: { ko: { label: '교합·미세 조정', detail: '자동 교합 · 6-DOF · 피봇 회전' }, en: { label: 'Occlusion and adjustment', detail: 'Automatic occlusion · 6-DOF · pivot rotation' } } },
              { key: 'contact', translations: { ko: { label: '접촉 분석', detail: '접촉 상태 · 거리 가시화' }, en: { label: 'Contact analysis', detail: 'Contact state · distance view' } } },
              { key: 'evaluation', translations: { ko: { label: '평가', detail: 'RMSE · Gap · FRE' }, en: { label: 'Evaluation', detail: 'RMSE · Gap · FRE' } } },
              { key: 'export', translations: { ko: { label: '저장·내보내기', detail: '프로젝트 · 평가 결과' }, en: { label: 'Save and export', detail: 'Project · evaluation results' } } }
            ],
            edges: [
              { from: 'prep', to: 'landmarks', direction: 'forward', translations: { ko: { label: '준비된 모델' }, en: { label: 'Prepared models' } } },
              { from: 'landmarks', to: 'frame', direction: 'forward', translations: { ko: { label: '입력 특징점' }, en: { label: 'Entered landmarks' } } },
              { from: 'frame', to: 'occlusion', direction: 'forward', translations: { ko: { label: '해부학 기준' }, en: { label: 'Anatomical reference' } } },
              { from: 'occlusion', to: 'contact', direction: 'forward', translations: { ko: { label: '조정 자세' }, en: { label: 'Adjusted pose' } } },
              { from: 'contact', to: 'evaluation', direction: 'forward', translations: { ko: { label: '접촉·거리 결과' }, en: { label: 'Contact and distance results' } } },
              { from: 'evaluation', to: 'export', direction: 'forward', translations: { ko: { label: '평가 결과' }, en: { label: 'Evaluation results' } } }
            ]
          }
        },
        {
          key: 'user-centered-decisions',
          layout: 'grid',
          placement: 'before-standard',
          translations: {
            ko: {
              heading: '연구진이 직접 쓰는 화면으로',
              body: '기능 수를 늘리는 것보다 연구진이 반복 작업을 끊김 없이 수행하고 결과를 비교할 수 있게 하는 데 우선순위를 두었습니다.',
              items: [
                '확대·축소 가능한 특징점 입력 화면 옆에 참고 이미지 배치',
                '교합 상태를 동시에 비교하는 다중 시점 화면',
                '프로젝트 저장·불러오기 흐름 통합과 단순화',
                '교합 과정을 확인하는 시뮬레이션 재생바',
                '미세 조정을 위한 피봇 회전 핸들',
                '모델 투명도와 특징점 가시성 제어'
              ]
            },
            en: {
              heading: 'Designed for direct researcher use',
              body: 'The priority was not feature count, but helping researchers repeat the workflow without interruption and compare its results.',
              items: [
                'A reference image beside the zoomable landmark-entry view',
                'Multiple simultaneous views of the occlusal state',
                'A unified and simplified project save/load flow',
                'A playback bar for reviewing the occlusion process',
                'Pivot rotation handles for fine adjustment',
                'Model-opacity and landmark-visibility controls'
              ]
            }
          },
          media: [
            {
              id: 'digital-occlusion-workflow-landmark-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-landmark-01.png', width: 960, height: 460, callouts: [{ n: 1, x: 0.193, y: 0.435, translations: { ko: { label: '참고 이미지' }, en: { label: 'Reference image' } } }, { n: 2, x: 0.172, y: 0.674, translations: { ko: { label: '특징점 목록' }, en: { label: 'Landmark list' } } }, { n: 3, x: 0.578, y: 0.543, translations: { ko: { label: '3D 턱 모델·특징점' }, en: { label: '3D jaw model with landmarks' } } }],
              translations: {
                ko: { caption: '참고 이미지와 확대·축소 가능한 3D 뷰를 한 화면에서 확인하며 특징점을 입력합니다. 합성 테스트 데이터 화면입니다.', alt: '왼쪽 참고 이미지와 특징점 목록, 오른쪽 3D 턱 모델과 치아 특징점이 함께 보이는 화면.' },
                en: { caption: 'Researchers enter landmarks while viewing a reference image beside a zoomable 3D view. The screen uses synthetic test data.', alt: 'Screen with a reference image and landmark list on the left and a 3D jaw model with dental landmarks on the right.' }
              }
            },
            {
              id: 'digital-occlusion-workflow-occlusion-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-occlusion-01.png',
              translations: {
                ko: { caption: '교합 상태와 접촉 거리 맵을 여러 시점에서 동시에 비교하는 작업 화면입니다. 합성 테스트 데이터 화면입니다.', alt: '주 시점과 세 보조 시점에서 붉은 접촉 거리 맵이 표시된 하악 모델을 비교하는 교합 화면.' },
                en: { caption: 'The occlusion workspace compares the occlusal state and contact-distance map across several views. The screen uses synthetic test data.', alt: 'Occlusion screen comparing a mandibular model with a red contact-distance map in one main and three secondary views.' }
              }
            },
            {
              id: 'digital-occlusion-workflow-evaluation-01',
              type: 'image',
              status: 'approved',
              publicPath: 'assets/projects/digital-occlusion-workflow/digital-occlusion-workflow-evaluation-01.png',
              translations: {
                ko: { caption: 'RMSE·Gap·FRE 계산과 결과 내보내기를 한 흐름으로 묶은 평가 화면입니다. 표시값은 UI 예시이며 성능 결과가 아닙니다.', alt: '왼쪽 평가 항목과 결과 표, 오른쪽 접촉 거리 맵이 함께 보이는 RMSE·Gap·FRE 평가 화면.' },
                en: { caption: 'The evaluation screen combines RMSE, Gap, and FRE calculation with result export. Displayed values illustrate the UI, not performance outcomes.', alt: 'RMSE, Gap, and FRE evaluation screen with evaluation controls and result tables on the left and a contact-distance map on the right.' }
              }
            }
          ]
        },
        {
          key: 'system-architecture',
          layout: 'wide',
          placement: 'before-standard',
          translations: {
            ko: { heading: 'Custom App 아키텍처와 소유권', body: '3D Slicer Custom App의 C++/Qt 셸, Python 워크플로우 모듈, 공통 상태·라이브러리를 한 구조로 설계했습니다. 협업 알고리즘과 엔진은 개인 구현으로 재귀속하지 않고, 이를 상태 흐름·UI·가시화·평가로 통합한 범위를 구분합니다. 2026년에는 Slicer 5.12.4·Qt 6으로 이관하고 AI 특징점 모델을 ONNX Runtime 별도 프로세스로 분리했으며, NSIS 설치본·포터블 배포와 Cython 보호를 적용했습니다.', items: ['Slicer 5.12.4·Qt 6 이관', 'ONNX Runtime 별도 프로세스(CPU/CUDA 선택)', 'NSIS 설치본·포터블 배포, Cython 보호'] },
            en: { heading: 'Custom App architecture and ownership', body: 'The 3D Slicer Custom App is structured around a C++/Qt shell, Python workflow modules, and shared state and libraries. Collaborative algorithms and engines are not reassigned as individual implementations; the individually owned integration into state flow, UI, visualization, and evaluation remains explicit. In 2026 the app was ported to Slicer 5.12.4 and Qt 6, the AI landmark model runs as a separate ONNX Runtime process, and delivery uses an NSIS installer, a portable build, and Cython protection.', items: ['Port to Slicer 5.12.4 and Qt 6', 'Separate ONNX Runtime process (CPU/CUDA selection)', 'NSIS installer and portable build, Cython protection'] }
          },
          diagram: {
            kind: 'system-flow',
            boundary: 'ownership-boundary',
            translations: {
              ko: { title: 'Custom App 통합 구조', caption: '협업 알고리즘·엔진과 개인이 소유한 아키텍처·통합 범위를 분리한 구조입니다.', boundaryLabel: '개인 소유와 팀 결과 분리' },
              en: { title: 'Custom App integration structure', caption: 'Architecture separating collaborative algorithms and engines from individually owned architecture and integration.', boundaryLabel: 'Individual ownership separated from team results' }
            },
            nodes: [
              { key: 'shell', translations: { ko: { label: 'C++ / Qt 셸', detail: '개인: 전체 아키텍처' }, en: { label: 'C++ / Qt shell', detail: 'Individual: complete architecture' } } },
              { key: 'workflow', translations: { ko: { label: 'Python 워크플로우', detail: '개인: workflow · UI/UX' }, en: { label: 'Python workflow', detail: 'Individual: workflow · UI/UX' } } },
              { key: 'shared-state', translations: { ko: { label: '공통 상태·라이브러리', detail: '개인: 상태·데이터 흐름' }, en: { label: 'Shared state and library', detail: 'Individual: state and data flow' } } },
              { key: 'landmarks', translations: { ko: { label: '특징점·해부학 좌표', detail: '협업 알고리즘 · 개인 통합' }, en: { label: 'Landmarks and anatomical frames', detail: 'Collaborative algorithms · individual integration' } } },
              { key: 'engines', translations: { ko: { label: '교합 엔진', detail: 'Geometric · PyBullet · SOFA 협업 엔진 · 개인 통합' }, en: { label: 'Occlusion engines', detail: 'Collaborative Geometric · PyBullet · SOFA engines · individual integration' } } },
              { key: 'evaluation-export', translations: { ko: { label: '평가·가시화·내보내기', detail: '지표 공동 정의 · 개인 계산·구현' }, en: { label: 'Evaluation, visualization, and export', detail: 'Metrics jointly defined · calculation and implementation individually owned' } } }
            ],
            edges: [
              { from: 'shell', to: 'workflow', direction: 'bidirectional', translations: { ko: { label: 'UI 명령·화면 상태' }, en: { label: 'UI commands and view state' } } },
              { from: 'workflow', to: 'shared-state', direction: 'bidirectional', translations: { ko: { label: '프로젝트 상태' }, en: { label: 'Project state' } } },
              { from: 'shared-state', to: 'landmarks', direction: 'bidirectional', translations: { ko: { label: '특징점·좌표 데이터' }, en: { label: 'Landmark and frame data' } } },
              { from: 'shared-state', to: 'engines', direction: 'bidirectional', translations: { ko: { label: '자세·접촉 상태' }, en: { label: 'Pose and contact state' } } },
              { from: 'shared-state', to: 'evaluation-export', direction: 'forward', translations: { ko: { label: '평가 입력·결과' }, en: { label: 'Evaluation input and results' } } }
            ]
          }
        },
        {
          key: 'verification-boundary',
          layout: 'wide',
          placement: 'before-standard',
          translations: {
            ko: {
              heading: '현재 검증 상태와 한계',
              body: '기능 동작과 임상 활용 가능성을 같은 주장으로 섞지 않습니다.',
              items: [
                '구현됨: 원본 STL 4개 작업 모델 합성, 치아·악안면 특징점, 해부학 좌표계, 자동 교합·6-DOF·접촉 분석, 그라인딩 재평가 루프, 평가·내보내기',
                '단위 시험 622개, 이전 버전(v1) golden 케이스 동등성 검증(차이 원장)',
                '검증 중: 연구진이 개발·시연 빌드를 직접 사용하며 워크플로우 사용성과 교합 결과를 검토',
                '주장하지 않음: 병원 설치, 실제 수술 사용, 의료기기 상태, 임상 효능·정확도·안전성, 화면 예시값의 성능 해석'
              ]
            },
            en: {
              heading: 'Current validation state and limitations',
              body: 'Functional operation and clinical applicability remain separate claims.',
              items: [
                'Implemented: working models composed from four source STLs, dental and maxillofacial landmarks, anatomical frames, automatic occlusion, 6-DOF and contact analysis, grinding re-evaluation loop, evaluation, and export',
                '622 unit tests, and golden-case parity checks against the previous version (v1) with a difference ledger',
                'Under review: researchers directly use development and demonstration builds to review workflow usability and occlusion output',
                'Not claimed: hospital installation, use in real surgery, medical-device status, clinical efficacy, accuracy or safety, or performance interpretation of displayed example values'
              ]
            }
          }
        },
        {
          key: 'long-term-direction',
          layout: 'wide',
          placement: 'after-standard',
          translations: {
            ko: { heading: '디지털 교합에서 전체 수술계획으로', body: '다음 연구 방향은 정상 교합 기반 하악 운동을 연결하고, 장기적으로 디지털 교합·계측·하악 운동을 포함하는 전체 구강악안면 수술계획 소프트웨어로 확장하는 것입니다. 이는 구현 완료가 아닌 삼성서울병원과 DIGITRACK의 장기 R&D 방향입니다. 절골·분절·가이드 계획(설계 단계, 미구현)도 이 방향에 속하며, 수술 중 내비게이션 OmfsNavi로 plan.json을 전달하는 방안은 호환 미검증 상태입니다.' },
            en: { heading: 'From digital occlusion to complete surgical planning', body: 'The next research direction connects normal-occlusion-based mandibular motion and, over the longer term, expands toward complete oral and maxillofacial surgical-planning software spanning digital occlusion, measurement, and mandibular motion. This is the long-term Samsung Medical Center and DIGITRACK R&D direction, not completed functionality. Osteotomy, segment, and guide planning (design stage, not implemented) belongs to this direction, and handing plan.json to the intraoperative navigation OmfsNavi is not yet verified for compatibility.' }
          }
        }
      ],
      blocks: [],
      links: [],
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '분리된 특징점·교합·평가 기능을 한 앱의 end-to-end 워크플로로 재설계',
          tags: ['3D Slicer', 'C++ · Qt', 'Python', 'VTK', 'PyBullet', 'ONNX Runtime'],
          brief: {
            problem: ['특징점 앱 분리·참고 이미지 대조 불편', '다중 시점 교합·저장·평가 화면 미통합'],
            did: ['기술 리드·메인 개발자', 'Custom App 아키텍처·end-to-end UI/UX', '엔진 통합·평가·내보내기·패키징'],
            result: ['7단계 워크플로가 동작하는 개발 빌드', '구강 스캔 특징점 주석 PoC 도구'],
            team: ['연구진의 지표 정의·빌드 직접 검토', '병원 제공 AI 특징점 모델·교합 엔진 지원']
          },
          sections: {
            'redesign-background': { items: ['2023.04–12 이전 앱 유지보수·검증', '2025.09–10 v1 교합 시뮬레이터 정리', '2026.03 구조·워크플로 재설계 시작', '2026.04 특징점 주석 PoC 도구(PySide6·VTK)'] },
            'integrated-workflow': { items: ['원본 STL 4개 → 작업 모델 합성', '치아 30개·악안면 30개 특징점 입력·가시화', '특징점 기반 해부학적 좌표계', '자동 교합·악궁 중점 6-DOF·피봇 회전', '접촉 상태·거리 가시화', '그라인딩 후 재교합·재평가 루프', 'Midline·Overjet·Overbite 목표값 지표', 'RMSE·Gap·FRE, 판정 요약·PNG·CSV·HTML 리포트'] },
            'user-centered-decisions': { items: ['특징점 입력 화면 옆 참고 이미지', '다중 시점 교합 비교', '저장·불러오기 흐름 통합', '시뮬레이션 재생바·피봇 회전 핸들', '모델 투명도·특징점 가시성 제어'] },
            'system-architecture': { items: ['C++/Qt 셸 + Python 워크플로 모듈', '공통 상태·라이브러리', '협업 알고리즘은 통합 범위로 구분', 'Slicer 5.12.4·Qt 6 이관', 'ONNX Runtime 별도 프로세스', 'NSIS 설치본·포터블, Cython 보호'] },
            'verification-boundary': { hidden: true },
            'long-term-direction': { items: ['정상 교합 기반 하악 운동 연결', '전체 구강악안면 수술계획으로 확장(장기 방향)', '절골·분절·가이드 계획(설계 단계, 미구현)', 'OmfsNavi plan.json 전달 호환 미검증'] }
          },
          sceneCaption: '디지털 교합 워크플로 개념도(합성 형상)'
        },
        en: {
          thesis: 'Separate landmark, occlusion, and evaluation tools redesigned as one end-to-end app',
          tags: ['3D Slicer', 'C++ · Qt', 'Python', 'VTK', 'PyBullet', 'ONNX Runtime'],
          brief: {
            problem: ['Landmark app separate from reference images', 'Occlusion views, saving, evaluation not integrated'],
            did: ['Technical lead and main developer', 'Custom App architecture and end-to-end UI/UX', 'Engine integration, evaluation, export, packaging'],
            result: ['Development build running the 7-step workflow', 'Intraoral-scan landmark annotation PoC tool'],
            team: ['Researchers define metrics and review builds', 'Hospital-provided AI landmark model; occlusion-engine support']
          },
          sections: {
            'redesign-background': { items: ['2023.04–12 maintained and verified the previous app', '2025.09–10 packaged the v1 occlusion simulator', '2026.03 redesign of structure and workflow', '2026.04 landmark annotation PoC (PySide6, VTK)'] },
            'integrated-workflow': { items: ['Four source STLs → composed working models', '30 dental and 30 maxillofacial landmarks', 'Landmark-based anatomical frame', 'Auto occlusion, arch-centre 6-DOF, pivot rotation', 'Contact state and distance display', 'Grinding, then re-occlusion and re-evaluation loop', 'Midline, Overjet, Overbite target metrics', 'RMSE, Gap, FRE; verdict summary; PNG, CSV, HTML reports'] },
            'user-centered-decisions': { items: ['Reference image beside landmark input', 'Multi-view occlusion comparison', 'Integrated save and load', 'Simulation playback bar and pivot handle', 'Model transparency and landmark visibility'] },
            'system-architecture': { items: ['C++/Qt shell + Python workflow modules', 'Shared state and libraries', 'Collaborator algorithms kept as integration scope', 'Port to Slicer 5.12.4 and Qt 6', 'Separate ONNX Runtime process', 'NSIS installer, portable build, Cython protection'] },
            'verification-boundary': { hidden: true },
            'long-term-direction': { items: ['Mandibular motion from normal occlusion', 'Toward full maxillofacial surgical planning (long-term)', 'Osteotomy, segment, guide planning (design stage, not implemented)', 'OmfsNavi plan.json handoff, compatibility unverified'] }
          },
          sceneCaption: 'Digital occlusion workflow concept (synthetic geometry)'
        }
      },
      // Web-only one-minute film (scripts/film/); excluded from the PDF source digest.
      film: {
        path: 'assets/films/digital-occlusion-workflow.mp4',
        poster: 'assets/films/digital-occlusion-workflow.webp',
        durationSeconds: 60,
        ko: {
          caption: '1분 소개 영상: 3D 재현(합성 형상)과 실제 화면. 두개골 모델 BodyParts3D, © DBCLS, CC BY 4.0',
          alt: '치과 계획실에서 두개골과 치열 모델에 특징점을 찍고 상·하악을 맞물려 접촉을 확인하는 3D 재현 영상',
          cues: [
            { start: 0.5, end: 4.8, text: '디지털 교합 워크플로' },
            { start: 5, end: 9.3, text: '특징점 앱이 분리되어 참고 이미지와 대조하기 불편했습니다' },
            { start: 9.5, end: 13.8, text: '교합, 저장, 평가 화면도 나뉘어 있었습니다' },
            { start: 14, end: 18.5, text: '원본 STL 4개를 작업 모델로 합칩니다' },
            { start: 18.7, end: 23.2, text: '치아 30개, 악안면 30개의 특징점을 입력합니다' },
            { start: 23.4, end: 27.9, text: '자동 교합으로 두 악궁을 맞춥니다' },
            { start: 28.1, end: 32.6, text: '6자유도와 피봇 회전으로 조정합니다' },
            { start: 32.8, end: 37.3, text: '접촉 상태와 거리를 눈으로 확인합니다' },
            { start: 37.5, end: 41.8, text: '그라인딩한 뒤 다시 교합하고 평가합니다' },
            { start: 42, end: 47.8, text: '7단계 워크플로가 동작하는 개발 빌드' },
            { start: 48, end: 53.8, text: '기술 리드와 메인 개발을 맡았습니다' },
            { start: 54, end: 59.5, text: '하나의 앱에서 입력부터 리포트까지' }
          ]
        },
        en: {
          caption: 'One-minute film: 3D reconstruction (synthetic geometry) and real screens. Skull model BodyParts3D, © DBCLS, CC BY 4.0',
          alt: 'A 3D reconstruction of a dental planning room where landmarks are placed on skull and dental models, the arches are brought together and contact is checked',
          cues: [
            { start: 0.5, end: 4.8, text: 'Digital occlusion workflow' },
            { start: 5, end: 9.3, text: 'Landmarking lived in a separate app, away from its references' },
            { start: 9.5, end: 13.8, text: 'Occlusion, saving and evaluation screens were split as well' },
            { start: 14, end: 18.5, text: 'Four source STL files become one working model' },
            { start: 18.7, end: 23.2, text: 'Thirty dental and thirty facial landmarks are entered' },
            { start: 23.4, end: 27.9, text: 'Automatic occlusion brings the arches together' },
            { start: 28.1, end: 32.6, text: 'Position is refined with 6-DOF and pivot controls' },
            { start: 32.8, end: 37.3, text: 'Contact and distance are visualized' },
            { start: 37.5, end: 41.8, text: 'After grinding, occlusion and evaluation run again' },
            { start: 42, end: 47.8, text: 'A development build with a working seven-step workflow' },
            { start: 48, end: 53.8, text: 'I was technical lead and main developer' },
            { start: 54, end: 59.5, text: 'From input to report in one application' }
          ]
        }
      },
      // Web-only 3D figure (js/scenes/occlusion.js); excluded from the PDF source digest.
      scene3d: {
        name: 'occlusion',
        poster: 'assets/3d/occlusion.webp',
        translations: {
          ko: { caption: '디지털 교합 워크플로우 개념도(합성 형상): 상악 15개·하악 15개 치아 랜드마크, 자동 교합과 6-DOF 조정으로 하악 치열을 맞추는 교합 정렬, 접촉 상태와 거리를 보는 교합 평가 순서입니다.', alt: '합성 두개골과 확대한 치열에서 치아 랜드마크, 하악 치열의 교합 정렬, 접촉·거리 색 표시가 이어지는 3D 개념도' },
          en: { caption: 'Concept of the digital occlusion workflow (synthetic geometry): 15 upper and 15 lower tooth landmarks, occlusal alignment of the lower dentition by automatic occlusion and 6-DOF adjustment, then occlusion evaluation of contact state and distance.', alt: '3D concept of a synthetic skull and an enlarged dentition showing tooth landmarks, occlusal alignment of the lower dentition and a contact and distance colour map' }
        }
      },
      translations: {
        ko: {
          title: '구강악안면 디지털 교합 워크플로우',
          shortTitle: '디지털 교합 워크플로우',
          eyebrow: '수술 로보틱스·내비게이션 · 임상 워크플로우 통합',
          thesis: '분리된 특징점·교합·평가 기능을 연구진이 한 앱에서 직접 다룰 수 있는 사용자 친화적 end-to-end 워크플로우로 재설계했습니다.',
          summary: '원본 STL 4개로 작업 모델을 합성하고, 병원 제공 AI 해부학 특징점 검출 모델을 별도 프로세스로 통합한 치아·악안면 특징점 단계, 해부학적 좌표계, 자동 교합·6-DOF 조정·접촉 분석, RMSE·Gap·FRE 평가와 내보내기를 하나의 Custom App으로 연결했습니다.',
          problem: '이전 흐름은 특징점 앱이 분리되어 참고 이미지 대조와 확대·이동이 불편했고, 교합의 다중 시점, 저장·불러오기, 악안면 특징점, 평가 화면이 충분히 통합되지 않았습니다.',
          role: '기술 리드·메인 개발자로 C++/Qt 셸, Python 모듈, 공통 라이브러리의 전체 Custom App 아키텍처를 설계하고 end-to-end UI/UX, 알고리즘·엔진 통합, 평가·내보내기, CMake/SuperBuild·테스트·패키징을 주도했습니다. 워크플로우에 들어가는 특징점 데이터를 위해 구강 스캔 특징점 주석 PoC 도구(PySide6·VTK)도 만들었습니다.',
          teamResult: '삼성서울병원 연구팀은 임상 워크플로우·특징점·평가 지표를 함께 정의하고 개발 빌드를 직접 검토합니다. AI 특징점 모델은 삼성서울병원 연구팀이 제공한 것이며, 저는 이를 별도 프로세스로 통합(CPU/CUDA 선택, 취소 시 롤백, 정답 비교)했고 학습은 하지 않았습니다. DIGITRACK 협업 팀은 교합 엔진 구현·연구를 지원했습니다.',
          evidence: '특징점 입력, 다중 시점 교합, 접촉 가시화, RMSE·Gap·FRE 평가와 내보내기가 동작하는 개발 빌드 영상·화면과 연구진 직접 사용 피드백이 근거입니다.',
          limitation: '현재는 개발·시연 빌드의 연구진 검증 단계입니다. 병원 설치, 실제 수술 사용, 의료기기 상태, 임상 효능·정확도·안전성을 주장하지 않으며 화면 값도 성능 결과로 인용하지 않습니다.',
          collaboration: '삼성서울병원과 DIGITRACK의 장기 R&D로 디지털 교합에서 정상 교합 기반 하악 운동과 전체 구강악안면 수술계획으로 확장하는 방향을 검토하고 있습니다. 2026년 협의에서는 병원 정의 특징점을 원본 STL 좌표로 전달하고, 주석·모델 학습·앱 통합의 책임을 구분했습니다. 재설계는 3월에 시작했고 새 저장소의 최초 커밋은 4월입니다.',
          mediaAlt: '합성 테스트 데이터에서 특징점 입력, 다중 시점 교합, 평가 화면이 이어지는 개발 빌드 시연.',
          mediaCaption: '합성 테스트 데이터로 특징점 입력, 다중 시점 교합, 평가 흐름을 시연한 개발 빌드입니다.',
          periodLabel: '2026.03 – 현재',
          roleLabel: '기술 리드 · 메인 개발자',
          status: '진행 중 · 연구진 검증',
          statusLabel: '진행 중 · 연구진 검증',
          ownedRole: '전체 Custom App 아키텍처, 워크플로우·UI/UX, 협업 알고리즘·엔진 통합, 평가·내보내기 파이프라인'
        },
        en: {
          title: 'Maxillofacial Digital Occlusion Workflow',
          shortTitle: 'Digital Occlusion Workflow',
          eyebrow: 'Surgical Robotics & Navigation · Clinical Workflow Integration',
          thesis: 'Redesigned separate landmarking, occlusion, and evaluation tools into a user-friendly end-to-end workflow that researchers can operate in one application.',
          summary: 'Composed working models from four source STLs and connected, in one Custom App, a dental and maxillofacial landmark step that integrates a hospital-provided AI anatomical-landmark detection model as a separate process, anatomical frames, automatic occlusion, 6-DOF adjustment, contact analysis, RMSE/Gap/FRE evaluation, and export.',
          problem: 'The earlier flow separated landmarking into another application, made reference comparison and view navigation awkward, lacked multi-view occlusion, fragmented save/load, omitted maxillofacial landmarks, and had no sufficiently integrated result screen.',
          role: 'As technical lead and primary developer, designed the complete Custom App architecture across the C++/Qt shell, Python modules, and shared library, and led the end-to-end UI/UX, algorithm and engine integration, evaluation/export, CMake/SuperBuild, testing, and packaging. Also built a proof-of-concept oral-scan landmark annotation tool (PySide6 and VTK) for the landmark data that feeds the workflow.',
          teamResult: 'Samsung Medical Center researchers jointly define the clinical workflow, landmarks, and evaluation metrics and directly review development builds. The AI landmark model was provided by the Samsung Medical Center research team; I integrated it as a separate process (CPU/CUDA selection, rollback on cancel, ground-truth comparison) and did not train it. The DIGITRACK team supports occlusion-engine implementation and research.',
          evidence: 'A working development build demonstrates landmarking, multi-view occlusion, contact visualization, RMSE/Gap/FRE evaluation, and export, with direct researcher use and feedback.',
          limitation: 'The software is under researcher validation as a development and demonstration build. This case does not claim hospital installation, use in real surgery, medical-device status, or clinical efficacy, accuracy, or safety; displayed values are not performance outcomes.',
          collaboration: 'The long-term Samsung Medical Center and DIGITRACK R&D direction expands from digital occlusion toward normal-occlusion-based mandibular motion and complete oral and maxillofacial surgical planning. The 2026 discussions specified hospital-defined landmarks in the original STL coordinate frame and distinguished annotation, model training, and application integration responsibilities. Redesign began in March; the first commit in the new repository dates to April.',
          mediaAlt: 'Development-build demonstration moving from landmarking through multi-view occlusion to evaluation on synthetic test data.',
          mediaCaption: 'Development-build demonstration of landmarking, multi-view occlusion, and evaluation using synthetic test data.',
          periodLabel: '2026.03 – present',
          roleLabel: 'Technical Lead · Primary Developer',
          status: 'Ongoing · Researcher Validation',
          statusLabel: 'Ongoing · Researcher Validation',
          ownedRole: 'Complete Custom App architecture, workflow and UI/UX, collaborative algorithm and engine integration, and evaluation/export pipeline'
        }
      }
    }),
    project({
      slug: 'life-careverse', tier: 'xr', period: '2023.07 – present', evidenceState: 'ongoing', lifecycleState: 'ongoing',
      capabilityKeys: ['xr-engineering', 'medical-navigation'], route: 'projects/life-careverse/',
      tech: ['Unity 6', 'Photon PUN2', 'Photon Voice', 'OpenXR / Android XR', 'Meta Quest 3 · Galaxy XR', 'DICOM 3D', 'FastAPI'],
      media: {
        lead: { id: 'life-careverse-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-clip-01.mp4' },
        video: { id: 'life-careverse-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-clip-01.mp4' },
        poster: { id: 'life-careverse-poster-01', type: 'image', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-poster-01.png' },
        gallery: [
          { id: 'life-careverse-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-gallery-01.png', width: 1055, height: 729, callouts: [{ n: 1, x: 0.758, y: 0.274, translations: { ko: { label: '공유 스크린' }, en: { label: 'Shared screen' } } }, { n: 2, x: 0.422, y: 0.35, translations: { ko: { label: '2D 계측 패널' }, en: { label: '2D measurement panel' } } }, { n: 3, x: 0.519, y: 0.634, translations: { ko: { label: '의사1·환자·의사2 3석' }, en: { label: 'Three seats: clinician 1, patient, clinician 2' } } }], translations: { ko: { caption: 'VR 상담실 배치 설계 — 의사1(Master)·환자·의사2 3석과 2D 계측 패널, 3D 모델 영역', alt: '원형 테이블을 둘러싼 의자 3개, 벽면의 공유 스크린과 조작 패널이 배치된 VR 상담실 조감도' }, en: { caption: 'VR consultation room layout: three seats for clinician 1 (master), the patient, and clinician 2, plus the 2D measurement panel and 3D model area', alt: 'Overhead view of the VR consultation room with three chairs around a round table, a wall-mounted shared screen, and a control panel' } } },
          { id: 'life-careverse-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-gallery-02.png', translations: { ko: { caption: '계측 패널이 세 시점에 동일하게 표시된 순간 — 왼쪽 의사1(Master), 가운데 환자, 오른쪽 의사2', alt: '세 참가자 시점을 나란히 놓은 화면으로, 각 화면의 공유 스크린이 같은 계측표와 치열궁 도해를 보여준다' }, en: { caption: 'The measurement panel shown identically from all three viewpoints: clinician 1 (master), the patient, clinician 2', alt: 'Three participant viewpoints side by side, each shared screen showing the same measurement table and dental-arch diagram' } } },
          { id: 'life-careverse-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-gallery-03.png', translations: { ko: { caption: '상악 분절을 떼어낸 상태가 세 시점에 함께 반영된 장면 — 오른쪽 화면에 아바타 두 명이 함께 보인다', alt: '두개골에서 보라색 상악 분절이 분리된 3D 모델과, 같은 상태를 보고 있는 아바타 두 명' }, en: { caption: 'A detached maxillary segment reflected across all three viewpoints at once, with two avatars visible in the right-hand view', alt: 'A 3D model with the purple maxillary segment separated from the skull, and two avatars viewing the same state' } } },
          { id: 'life-careverse-gallery-04', type: 'image', status: 'approved', publicPath: 'assets/projects/life-careverse/life-careverse-gallery-04.png', translations: { ko: { caption: '병원 대기공간에서 진행한 착용 세션 (얼굴은 비식별 처리)', alt: '병원 대기공간 의자에 앉아 헤드셋을 쓰고 컨트롤러를 든 참가자 두 명, 얼굴은 모자이크 처리되어 있다' }, en: { caption: 'A headset session run in a hospital waiting area (faces de-identified)', alt: 'Two participants seated in a hospital waiting area wearing headsets and holding controllers, faces pixelated' } } },
        ]
      },
      pdf: { ko: 'assets/pdfs/life-careverse-ko.pdf', en: 'assets/pdfs/life-careverse-en.pdf' },
      pdfSequence: {
        middle: ['shared-state', 'xr-application', 'multiuser-demo', 'adoption-boundary'],
        evidenceId: 'life-careverse-clip-01',
        diagram: {
          kind: 'sync-topology',
          translations: {
            ko: { title: '3인 세션 공유 상태', nodes: ['PUN2 공유 상태', '의사1 (Master)', '환자', '의사2'] },
            en: { title: 'Three-user shared state', nodes: ['PUN2 shared state', 'Clinician 1 (Master)', 'Patient', 'Clinician 2'] }
          }
        }
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '의료진·환자가 한 VR 상담실에서 같은 3D 악골 모델을 함께 봄',
          tags: ['Unity 6', 'Photon PUN2 · Voice', 'OpenXR', 'Meta Quest 3', 'Galaxy XR', 'FastAPI'],
          brief: {
            problem: ['2D 계측과 3D 골격 변화를 함께 설명', '같은 지점을 보는지 확인할 방법 없음'],
            did: ['Unity 클라이언트 전체', '룸·역할·상태 동기화·음성 채팅', 'OpenXR·Android XR 이식, 서버·전처리'],
            result: ['3인 동시 VR 상담 세션', 'Quest 3·Galaxy XR 동작', '2026.07 전처리 도구 → 유지보수'],
            team: ['소프트웨어 저작권 등록', '환자 데모·설문 진행 중']
          },
          points: ['접속 순서로 의사1·환자·의사2 역할 배정', '모델 자세·분절·페이지·발화자 공유', '환자 CT 볼륨을 3D·단면으로 로딩', '제조사 SDK → OpenXR·Android XR', 'FastAPI 파일 서버, STL 경량화·슬라이드 변환'],
          sceneCaption: '3인 VR 상담실 개념도(합성 형상)'
        },
        en: {
          thesis: 'Clinicians and patient share one 3D jaw model in one VR consultation room',
          tags: ['Unity 6', 'Photon PUN2 · Voice', 'OpenXR', 'Meta Quest 3', 'Galaxy XR', 'FastAPI'],
          brief: {
            problem: ['2D measurements and 3D skeletal change explained together', 'No way to confirm everyone sees the same spot'],
            did: ['Entire Unity client', 'Rooms, roles, state sync, voice chat', 'OpenXR/Android XR port, server and preprocessing'],
            result: ['Three-person live VR consultation', 'Runs on Quest 3 and Galaxy XR', 'Preprocessing tool by 2026.07, then maintenance'],
            team: ['Software copyright registration', 'Patient demos and survey in progress']
          },
          points: ['Join order assigns doctor 1, patient, doctor 2', 'Shared model pose, segments, page, speaker', 'Patient CT volume loaded in 3D and slices', 'Vendor SDK → OpenXR and Android XR', 'FastAPI file server, STL decimation, slide conversion'],
          sceneCaption: 'Three-person VR consultation room concept (synthetic geometry)'
        }
      },
      // Web-only 3D figure (js/scenes/omfsvr.js); excluded from the PDF source digest.
      scene3d: {
        name: 'omfsvr',
        poster: 'assets/3d/omfsvr.webp',
        translations: {
          ko: { caption: '3인 VR 상담 개념도(일반 아바타): 의사1(Master)·환자·의사2가 CT 기반 3D 악골 모델과 2D 계측 패널을 함께 보고, 모델 자세와 페이지 번호가 세 참가자에게 동기화됩니다.', alt: '헤드셋을 쓴 세 참가자가 타원형 책상 위의 분절 색 3D 악골 모델과 벽의 계측 패널을 함께 보는 VR 상담실 3D 개념도' },
          en: { caption: 'Concept of the three-user VR consultation (generic avatars): clinician 1 (master), the patient and clinician 2 view a CT-derived 3D jaw model and a 2D measurement panel, with model pose and page number synchronized to all three.', alt: '3D concept of a VR consultation room where three headset users share a segmented 3D jaw model above an oval desk and a measurement panel on the wall' }
        }
      },
      translations: {
        ko: {
          title: 'OMFS VR — 멀티유저 수술상담', shortTitle: 'OMFS VR', eyebrow: 'XR·공간 시각화 · 멀티유저 VR',
          thesis: '의료진과 환자가 같은 VR 상담실에 동시 접속해 하나의 3D 악골 모델과 수술계획을 함께 보는 애플리케이션을 구현합니다.',
          summary: '접속 순서로 역할이 정해지는 3인 VR 상담 세션을 Unity와 Photon PUN2·Voice로 구현하고, 환자 CT에서 만든 3D 악골 모델과 계측 패널을 세 시점이 같은 상태로 공유하도록 만들었습니다. OpenXR 기반으로 구성해 Meta Quest 3와 Galaxy XR에서 동작합니다.',
          problem: '턱교정 수술 상담은 2D 계측과 3D 골격 변화를 같이 설명해야 하는데, 모니터 한 대를 함께 보는 방식으로는 의료진과 환자가 같은 지점을 보고 있는지 확인할 방법이 없었습니다.',
          role: 'Unity 클라이언트 전체를 맡아 Photon 룸과 역할 배정, 모델 자세·분절·페이지 상태 동기화, 음성 채팅과 발화자 표시, DICOM 볼륨 로딩, 백엔드 연동을 구현했고, 특정 제조사 SDK 의존을 걷어내고 OpenXR·Android XR로 옮기는 이식까지 수행했습니다. 서버 쪽에서는 2024년 클라이언트용 FastAPI 파일 서버를 만들었고, 2025.12–2026.07에는 데이터 서버와 전처리 파이프라인(STL 메시 경량화, 상담 슬라이드의 이미지 변환)을 구축했습니다.',
          teamResult: '소프트웨어 저작권 등록과 환자 데모·설문조사, 외부 병원 실증 계획은 연구팀 공동 결과입니다. 데모와 설문조사는 진행 중이고 외부 실증은 아직 예정 단계이므로, 확정된 것과 계획인 것을 구분해 적습니다.',
          evidence: '세 참가자 시점을 동시에 녹화한 상담 세션 클립이 근거입니다. 왼쪽 의사1(Master), 가운데 환자, 오른쪽 의사2 화면이 한 프레임에 들어 있어, 한 사람의 조작이 나머지 두 화면에 같은 자세와 같은 계측값으로 나타나는지를 그대로 대조할 수 있습니다.',
          limitation: '클립은 동기화와 공간 배치가 동작함을 보여줄 뿐, 상담 품질이나 치료 결과가 나아졌다고 주장하지 않습니다.',
          collaboration: '연구진과 다인 상담의 자료 준비·모델 조작·공유 상태를 협의하고, 전처리 도구와 사용 안내를 연결했습니다. 클라이언트·데이터 경로의 구현과 연구팀의 설문·외부 실증은 구분합니다.',
          mediaAlt: '왼쪽부터 의사1(Master)·환자·의사2 시점을 나란히 놓은 3분할 화면. 세 화면 모두 같은 3D 두개골·악골 모델을 같은 자세로 표시한다.', mediaCaption: '3인 VR 상담 세션을 참가자별 시점으로 동시에 녹화한 24초 클립입니다. 왼쪽이 의사1(Master), 가운데가 환자, 오른쪽이 의사2 시점이며, 한 사람이 모델을 움직이면 세 화면에 같이 반영됩니다.',
          status: '진행 중', cardProblem: '의료진과 환자가 같은 3D 수술계획을 같은 상태로 봅니다.', cardOwnedRole: '3인 VR 상담 Unity 클라이언트 전체를 구현했습니다.', cardEvidence: '세 시점을 동시에 녹화한 상담 세션 클립이 근거입니다.', problemSummary: '3인이 같은 VR 공간에서 같은 수술계획을 보게 만듭니다.', ownedRole: 'Photon 동기화부터 DICOM 로딩, 플랫폼 이식까지 클라이언트를 구현했습니다.', verifiedEvidence: '세 시점이 같은 모델 자세와 계측값을 보여주는 상담 세션 클립이 근거입니다.', visualAlt: '3인 VR 상담 세션의 3분할 동시 시점.', visualCaption: '3인 VR 상담 세션 동시 시점 클립.'
        },
        en: {
          title: 'OMFS VR — Multi-user surgical consultation', shortTitle: 'OMFS VR', eyebrow: 'XR & Spatial Visualization · Multi-user VR',
          thesis: 'Build an application where clinicians and a patient join the same VR consultation room and look at one shared 3D jaw model and surgical plan together.',
          summary: 'Built a three-user VR consultation session in Unity with Photon PUN2 and Voice, where roles are assigned by join order and all three viewpoints share the same state of a CT-derived 3D jaw model and its measurement panel. Built on OpenXR to run on Meta Quest 3 and Galaxy XR.',
          problem: 'Orthognathic consultation has to explain 2D measurements and 3D skeletal change at once, and gathering around a single monitor gave no way to confirm that clinician and patient were looking at the same thing.',
          role: 'Owned the Unity client end to end: Photon rooms and role assignment, synchronization of model pose, segments, and page state, voice chat with speaker indication, DICOM volume loading, and backend integration, then carried out the port off a vendor-specific SDK onto OpenXR and Android XR. On the server side, built a FastAPI file server for the client in 2024, and from 2025.12 to 2026.07 a data server with a preprocessing pipeline (STL mesh decimation and conversion of consultation slides to images).',
          teamResult: 'Software copyright registration, the patient demonstration and survey, and the planned external-hospital validation are joint research-team results. The demonstration and survey are under way; the external validation is still only planned.',
          evidence: 'A consultation-session clip recorded simultaneously from all three participant viewpoints is the evidence. Clinician 1 (master), the patient, and clinician 2 sit in one frame, so a viewer can check directly whether one person moving the model leaves the other two views showing the same pose and the same measurements.',
          limitation: 'The clip shows that synchronization and spatial layout work; it claims no improvement in consultation quality or treatment outcome.',
          collaboration: 'Worked with researchers on data preparation, model interaction, and shared state for multi-user consultation, connecting preprocessing tools with user guidance. Client and data-path implementation are separate from the research team’s surveys and external validation.',
          mediaAlt: 'A three-panel view showing, left to right, the viewpoints of clinician 1 (master), the patient, and clinician 2, each displaying the same 3D skull and jaw model in the same pose.', mediaCaption: 'A 24-second clip of a three-user VR consultation session recorded from each participant viewpoint at once: clinician 1 (master) on the left, the patient in the middle, clinician 2 on the right; moving the model in one view updates all three.',
          status: 'Ongoing', cardProblem: 'Let clinicians and a patient see the same 3D surgical plan in the same state.', cardOwnedRole: 'Implemented the whole Unity client for the three-user VR consultation.', cardEvidence: 'A consultation-session clip recorded from three viewpoints at once is the evidence.', problemSummary: 'Put three people in one VR space looking at the same surgical plan.', ownedRole: 'Implemented the client from Photon synchronization to DICOM loading and the platform port.', verifiedEvidence: 'A consultation clip in which all three viewpoints show the same model pose and measurements is the evidence.', visualAlt: 'Three simultaneous viewpoints of a three-user VR consultation session.', visualCaption: 'Simultaneous three-viewpoint clip of a VR consultation session.'
        }
      },
      blocks: [
        { key: 'shared-state', type: 'system', translations: { ko: { heading: '공유 상태', body: '접속 순서로 의사·환자·의사 세 역할을 배정하고, 모델 자세와 분절 상태, 페이지 번호, 발화자 표시를 세 참가자에게 같이 반영했습니다.' }, en: { heading: 'Shared state', body: 'Assigned the clinician, patient, and clinician roles by join order, and reflected model pose, segment state, page number, and speaker indication to all three participants together.' } } },
        { key: 'xr-application', type: 'text', translations: { ko: { heading: '상담 공간과 클라이언트 범위', body: '의사1(Master)·환자·의사2가 앉는 세 자리와 2D 계측 패널, 3D 모델 영역의 위치를 상담 동선에 맞춰 배치 설계했습니다. 로그인에서 로비를 거쳐 상담룸으로 들어가는 흐름을 만들고, 백엔드에서 받은 환자 케이스를 고르면 해당 CT 볼륨을 3D와 단면으로 불러오도록 했습니다. 이후 입력·카메라 구성을 특정 제조사 SDK에서 OpenXR·Android XR 표준으로 옮겨 같은 빌드가 여러 헤드셋에서 돌아가게 정리했습니다. 클라이언트 구현과 함께 서버 연동, 모델 경량화·슬라이드 변환 전처리, 사용 가이드를 정리해 연구팀의 자료 준비와 시연을 지원했습니다. 2026.07까지 전처리 도구(3열 웹 탐색기, 업로드·드래그앤드롭, 슬라이드 에디터, 5장 가이드)를 만들었고 이후 유지보수 단계입니다.' }, en: { heading: 'Consultation space and client scope', body: 'Laid out the room around the consultation itself: three seats for clinician 1 (master), the patient, and clinician 2, a 2D measurement panel, and the 3D model area. Built the login to lobby to consultation-room flow, so that selecting a patient case served by the backend loads that CT volume as both a 3D model and cross-sections, then moved the input and camera rig off a single vendor SDK onto the OpenXR and Android XR standards so one build runs on more than one headset. Alongside the client, I contributed server integration, model simplification and slide conversion, and user guidance to support research-team data preparation and demonstrations. Development continued until 2026.07 with the preprocessing tool (three-column web explorer, upload and drag-and-drop, slide editor, five-chapter guide); the project has been in maintenance since.' } } },
        { key: 'multiuser-demo', type: 'evidence', translations: { ko: { heading: '멀티유저 시연', body: '세 참가자의 시점을 동시에 녹화해, 한쪽의 조작이 나머지 두 화면에 같은 상태로 나타나는지를 근거로 삼습니다.' }, en: { heading: 'Multi-user demonstration', body: 'Recording all three viewpoints at once makes the evidence checkable: one participant manipulates, and the other two views show the same state.' } } },
        { key: 'adoption-boundary', type: 'limitation', translations: { ko: { heading: '채택 경계', body: '환자 데모와 설문조사는 진행 중이고 외부 병원 실증은 예정 단계입니다. 연구팀의 등록·데모·실증 계획을 개인 성과나 임상 효과로 확대하지 않습니다.' }, en: { heading: 'Adoption boundary', body: 'The patient demonstration and survey are under way and the external-hospital validation is still planned. Do not turn the research team registration, demonstrations, or validation plans into individual or clinical-outcome claims.' } } }
      ]
    }),
    project({
      slug: 'rtms-navigation', tier: 'surgical-robotics', period: '2024.07 – 2026.08', evidenceState: 'verified', lifecycleState: 'completed',
      capabilityKeys: ['medical-navigation', 'registration'], route: 'projects/rtms-navigation/',
      tech: ['3D Slicer', 'VTK', 'PyQt5', 'Python', 'PyTorch (inference integration)', 'Optical tracking', 'TCP/IP binary protocol', 'License gating'],
      media: {
        lead: { id: 'rtms-navigation-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-clip-01.mp4' },
        video: { id: 'rtms-navigation-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-clip-01.mp4' },
        poster: { id: 'rtms-navigation-poster-01', type: 'image', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-poster-01.png' },
        gallery: [
          { id: 'rtms-navigation-lead-01', type: 'image', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-lead-01.png', width: 1471, height: 749, callouts: [{ n: 1, x: 0.309, y: 0.31, translations: { ko: { label: '추적 장치·마커 상태' }, en: { label: 'Tracker and marker status' } } }, { n: 2, x: 0.78, y: 0.127, translations: { ko: { label: '거리·기울기 안내' }, en: { label: 'Distance and tilt guidance' } } }, { n: 3, x: 0.527, y: 0.701, translations: { ko: { label: '과녁 뷰' }, en: { label: 'Bullseye view' } } }], translations: { ko: { caption: 'NeuroPilot 내비게이션 모듈 — 추적 장치·환자 마커·코일 마커 상태와 표적까지의 거리·기울기 안내', alt: '추적 장치와 환자·코일 마커 상태, 표적 거리·기울기 안내, 조준 가이드가 표시된 NeuroPilot 내비게이션 화면 (프로젝트 경로는 가림)' }, en: { caption: 'NeuroPilot navigation module: tracker, patient-marker and coil-marker status with distance and tilt guidance to the target', alt: 'NeuroPilot navigation screen showing tracker and marker status, distance and tilt guidance to the target, and the aiming guide (project path hidden)' } } },
          { id: 'rtms-navigation-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-gallery-01.png', translations: { ko: { caption: 'NeuroPilot 표적 설정 화면 — 대뇌 피질 표면 모델 위의 자극 표적 라벨', alt: '반투명 대뇌 표면 모델 위에 LEFT_DLPFC 등 자극 표적 구가 표시된 NeuroPilot 3D 뷰' }, en: { caption: 'NeuroPilot target view: stimulation targets labelled on the cortical surface model', alt: 'NeuroPilot 3D view with stimulation-target spheres such as LEFT_DLPFC on a translucent cortical surface model' } } },
          { id: 'rtms-navigation-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-gallery-02.png', translations: { ko: { caption: 'AI 뇌 영역분할 — 두개골을 제거한 뇌 3D 모델과 축상·관상·시상 단면의 조직 분할', alt: '두개골을 제거한 뇌 표면 3D 렌더링과, 조직별로 밝기를 나눈 축상·관상·시상 MRI 단면이 함께 표시된 NeuroPilot AI 화면' }, en: { caption: 'AI brain segmentation: a skull-stripped 3D brain model with tissue segmentation on the axial, coronal, and sagittal slices', alt: 'NeuroPilot AI screen showing a skull-stripped 3D brain surface beside axial, coronal, and sagittal MRI slices with tissue-level segmentation' } } },
          { id: 'rtms-navigation-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/rtms-navigation/rtms-navigation-gallery-03.png', translations: { ko: { caption: '뇌 영역 파셀레이션 — 표준 영역 체계로 색을 나눈 분할 결과를 단면 영상에 겹쳐 표시', alt: '축상·관상·시상 단면 영상 위에 뇌 영역이 색상별로 구분되어 겹쳐진 화면과, 머리 표면 3D 재구성 모델' }, en: { caption: 'Cortical parcellation: region-coded segmentation overlaid on the slice views, with the reconstructed head surface', alt: 'Colour-coded brain regions overlaid on axial, coronal, and sagittal slice views, alongside a 3D reconstruction of the head surface' } } },
        ]
      },
      pdf: { ko: 'assets/pdfs/rtms-navigation-ko.pdf', en: 'assets/pdfs/rtms-navigation-en.pdf' },
      pdfSequence: {
        middle: ['navigation-ui-workflow', 'coordinate-registration-chain', 'device-system-integration', 'clinical-product-boundary'],
        evidenceId: 'rtms-navigation-clip-01',
        diagram: {
          kind: 'navigation-loop',
          translations: {
            ko: { title: '입력에서 조준 안내까지의 좌표 루프', nodes: ['트래커·태블릿 입력', '랜드마크+ICP 정합', '환자-코일 변환 체인', 'Slicer 내비게이션 UI'] },
            en: { title: 'Coordinate loop from input to aiming guidance', nodes: ['Tracker + tablet input', 'Landmark + ICP registration', 'Patient-coil transform chain', 'Slicer navigation UI'] }
          }
        }
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '광학 추적·3D Slicer 기반의 라이선스 배포 코일 내비게이션',
          tags: ['3D Slicer', 'VTK', 'PyQt5', 'ICP', '광학 추적', 'TCP/IP'],
          brief: {
            problem: ['영상·트래커·태블릿·로봇 좌표계가 제각각', '하나의 검증 가능한 흐름 필요'],
            did: ['화면 흐름·정합 엔진·좌표 체인 리드', '트래커 SDK v7.1.2 이전·태블릿 프로토콜·로봇 연동', '라이선스 검증·옵션 기능 게이팅'],
            result: ['라이선스 배포 빌드 납품', '이슈 단위 회귀 테스트 스위트', '2026.08 고객사 이관·자문'],
            team: ['일부 화면 모듈은 동료와 공동']
          },
          points: ['홈 6개 메뉴가 DICOM→정합→표적→세션 단계 게이팅', '과녁 뷰와 거리·기울기 안내로 조준', '랜드마크 + ICP 3모드 정합', '정량평가 도구(평가 전용 브랜치)', '깊이 카메라 정합 프로그램(C++·Qt·VTK)'],
          sceneCaption: '코일 내비게이션 개념도(합성 형상)'
        },
        en: {
          thesis: 'Optical tracking and 3D Slicer as a licensed coil-navigation product',
          tags: ['3D Slicer', 'VTK', 'PyQt5', 'ICP', 'Optical tracking', 'TCP/IP'],
          brief: {
            problem: ['Images, tracker, tablet, robot in separate frames', 'Needed one verifiable flow'],
            did: ['Led screen flow, registration engine, transform chain', 'Tracker SDK v7.1.2 migration, tablet protocol, robot link', 'License checks and option gating'],
            result: ['Licensed release builds delivered', 'Issue-by-issue regression test suite', 'Customer handover and advisory role, 2026.08'],
            team: ['Some screen modules built with a colleague']
          },
          points: ['Six home menus gate DICOM → registration → target → session', 'Bullseye view with distance and tilt guidance', 'Landmark + ICP registration in three modes', 'Quantitative evaluation tool (evaluation branch)', 'Depth-camera registration program (C++, Qt, VTK)'],
          sceneCaption: 'Coil navigation concept (synthetic geometry)'
        }
      },
      // Web-only one-minute film (scripts/film/); excluded from the PDF source digest.
      film: {
        path: 'assets/films/rtms-navigation.mp4',
        poster: 'assets/films/rtms-navigation.webp',
        durationSeconds: 60,
        ko: {
          caption: '1분 소개 영상: 3D 재현(합성 형상)과 실제 화면',
          alt: 'rTMS 치료실에서 추적된 코일을 머리 모형의 표적에 맞추고 과녁 화면으로 확인하는 3D 재현 영상',
          cues: [
            { start: 0.5, end: 4.8, text: 'rTMS 코일 내비게이션' },
            { start: 5, end: 9.3, text: '영상, 트래커, 태블릿, 로봇의 좌표계가 제각각이었습니다' },
            { start: 9.5, end: 13.8, text: '검증 가능한 하나의 흐름이 필요했습니다' },
            { start: 14, end: 18.5, text: '랜드마크로 머리와 영상을 맞춥니다' },
            { start: 18.7, end: 23.2, text: 'ICP로 표면 정합을 이어 갑니다' },
            { start: 23.4, end: 27.9, text: '과녁 뷰로 표적을 조준합니다' },
            { start: 28.1, end: 32.6, text: '거리와 기울기를 안내합니다' },
            { start: 32.8, end: 37.3, text: '추적된 코일이 표적에 맞춰집니다' },
            { start: 37.5, end: 41.8, text: '영상, 정합, 표적, 세션을 단계별로 진행합니다' },
            { start: 42, end: 47.8, text: '화면 흐름, 정합 엔진, 좌표 체인을 리드했습니다' },
            { start: 48, end: 53.8, text: '일부 화면 모듈은 동료와 함께 만들었습니다' },
            { start: 54, end: 59.5, text: '라이선스 배포 빌드 납품, 2026년 8월 고객사 이관' }
          ]
        },
        en: {
          caption: 'One-minute film: 3D reconstruction (synthetic geometry) and real screens',
          alt: 'A 3D reconstruction of an rTMS room where a tracked coil is aligned to a target on a head phantom and checked on a bullseye view',
          cues: [
            { start: 0.5, end: 4.8, text: 'rTMS coil navigation' },
            { start: 5, end: 9.3, text: 'Image, tracker, tablet and robot each used their own coordinates' },
            { start: 9.5, end: 13.8, text: 'They needed one verifiable flow' },
            { start: 14, end: 18.5, text: 'Landmarks align the head with the image' },
            { start: 18.7, end: 23.2, text: 'ICP continues with surface registration' },
            { start: 23.4, end: 27.9, text: 'A bullseye view guides the aim' },
            { start: 28.1, end: 32.6, text: 'It shows distance and tilt' },
            { start: 32.8, end: 37.3, text: 'The tracked coil is aligned to the target' },
            { start: 37.5, end: 41.8, text: 'Image, registration, target and session run in gated steps' },
            { start: 42, end: 47.8, text: 'I led the screen flow, registration engine and transform chain' },
            { start: 48, end: 53.8, text: 'Some screen modules were built with a colleague' },
            { start: 54, end: 59.5, text: 'Licensed build delivered; handed over in August 2026' }
          ]
        }
      },
      // Web-only 3D figure (js/scenes/neuro.js); excluded from the PDF source digest.
      scene3d: {
        name: 'neuro',
        poster: 'assets/3d/neuro.webp',
        translations: {
          ko: { caption: '코일 내비게이션 개념도(일반 형상, 수치 없음): 추적 포인터로 얼굴과 이마에서 찍은 표면점을 랜드마크로 대략 맞춘 뒤 ICP 반복으로 머리 모델에 정합하고, 로봇 연동으로 TMS 코일을 두피 표적에 정렬합니다.', alt: '추적 포인터로 찍은 얼굴 표면점이 앉은 사람의 머리 모델에 정합되고 로봇 팔 끝의 TMS 코일이 두피 표적에 닿는 3D 개념도' },
          en: { caption: 'Concept of coil navigation (generic geometry, no values): surface points digitized on the face and forehead with the tracked pointer are coarsely aligned by landmarks and registered to the head model by ICP iterations; through robot integration, the TMS coil is then aligned to scalp targets.', alt: '3D concept in which face surface points digitized with a tracked pointer are registered to the head model of a seated person and a TMS coil on a robot arm reaches a scalp target' }
        }
      },
      translations: {
        ko: {
          title: 'rTMS 코일 내비게이션 소프트웨어 (NeuroPilot)', shortTitle: 'NeuroPilot 코일 내비게이션', eyebrow: '수술 로보틱스·내비게이션 · 검증됨 · 이관',
          thesis: '광학 트래킹과 3D Slicer를 라이선스로 배포되는 코일 내비게이션 제품으로 완성해, 코일의 위치·각도와 타깃 오차를 표시합니다.',
          summary: '3D Slicer 위에 시술 준비부터 실시간 코일 내비게이션까지 이어지는 화면 흐름, 랜드마크·ICP 정합 엔진, 광학 트래커·태블릿·로봇 연동, 라이선스 기반 제품 구조를 설계해 고객사에 납품했고, 2026년 8월 고객사 개발팀으로 이관한 뒤 자문으로 참여합니다.',
          problem: '서로 다른 좌표계에 있는 의료영상, 트래커, 태블릿, 로봇을 하나의 검증 가능한 흐름으로 묶어야 했습니다.',
          role: '3D Slicer 기반 시술 준비·내비게이션 화면 흐름, 랜드마크와 ICP를 함께 쓰는 정합 엔진과 좌표 변환 체인, 광학 트래커 SDK 마이그레이션·태블릿 프로토콜·로봇 연동, 라이선스 검증과 옵션 기능 게이팅을 포함한 제품 구조를 리드했습니다. 2026년 6~8월에는 광학 트래커 SDK를 v6에서 v7.1.2로 옮기며 코어 DLL 5개를 DtSkadi.dll 하나로 합쳤고, 제품·옵션 게이팅과 PC 바인딩을 갖춘 제품 인증 라이선스 체계와 발급 도구를 만들었습니다. 고객 제공 AI 모듈(랜드마크·치료 위치·코일 각도 최적화)은 폴더 교체로 갱신하는 어댑터 경계로 연결하고 각도 최적화 UI·진행 표시·중단, 프로젝트 초기화와 다중 실행 방지를 구현했습니다. 태블릿 TCP 프로토콜은 동료가 만든 C++ NaviClient 프로토콜을 이식했습니다. 보건의료 R&D 과제용 깊이 카메라(LiDAR/ToF) 기반 정합 프로그램(C++·Qt·VTK)에서는 정합 워크플로우, 결과 패널·행렬 내보내기, 트래커 SDK 연동 개선을 맡았습니다.',
          teamResult: 'AT&C가 라이선스 운영과 도입을 판단합니다. 정합·좌표 변환·내비게이션 UI 구조는 직접 설계했고 일부 화면 모듈은 동료 한 명과 함께했습니다.',
          evidence: '라이선스로 기능이 게이팅되는 실제 배포 빌드, 이슈 단위로 쌓아 온 회귀 테스트 스위트, 좌표 변환·정합 동작 로그가 근거입니다.',
          limitation: '임상적 유효성, 정량 정확도, 인허가 상태는 주장하지 않고 환자 데이터도 포함하지 않습니다.',
          collaboration: '고객이 제공한 AI 모델을 앱에 통합하고, 정합·타겟·통신의 책임과 평가 데이터의 정의를 협의했습니다. 기준 좌표의 품질 문제는 재측정 요청으로 남겼으며 모델 자체의 학습·개발과 구분합니다.',
          mediaAlt: '로봇 암과 치료 의자, 코일, 내비게이션 화면이 배치된 전시 부스에서 TMS 로봇 시스템이 동작하는 장면.', mediaCaption: '전시 부스의 TMS 코일 내비게이션 로봇 시스템 시연입니다 — 로봇 암, 치료 의자, 코일, 내비게이션 화면이 한자리에 놓인 구성.',
          status: '검증됨 · 완료 (2026.08 이관)', cardProblem: '서로 다른 좌표계의 장치를 하나의 제품 흐름으로 묶습니다.', cardOwnedRole: '화면 흐름·정합 엔진·장치 연동·제품 구조를 리드했습니다.', cardEvidence: '라이선스 게이팅 배포 빌드와 회귀 테스트 스위트.', problemSummary: '트래커·태블릿·로봇을 하나의 내비게이션 제품으로 묶습니다.', ownedRole: '화면 흐름, 정합 엔진, 장치 연동, 제품 구조를 리드했습니다.', verifiedEvidence: '라이선스 게이팅 배포 빌드와 이슈별 회귀 테스트가 근거이며 임상 결과는 주장하지 않습니다.', visualAlt: '전시 부스의 TMS 코일 내비게이션 로봇 시스템.', visualCaption: '전시 부스의 TMS 코일 내비게이션 로봇 시스템 시연입니다.'
        },
        en: {
          title: 'rTMS Coil Navigation Software (NeuroPilot)', shortTitle: 'NeuroPilot Coil Navigation', eyebrow: 'Surgical Robotics & Navigation · Verified · Handed over',
          thesis: 'Turn optical tracking and 3D Slicer into a license-gated coil-navigation product that gives operators position and angle guidance they can rely on.',
          summary: 'Designed the 3D Slicer workflow from procedure setup to real-time coil navigation, the landmark-and-ICP registration engine, tracker, tablet, and robot integration, and a license-gated product structure, delivered it to the customer, and handed it over to the customer’s development team in August 2026, after which I take part as an adviser.',
          problem: 'Medical images, a tracker, a tablet, and a robot each sit in their own coordinate frame and had to become one verifiable flow.',
          role: 'Led the 3D Slicer procedure-setup and navigation workflow, the registration engine combining landmarks and ICP with its coordinate-transform chain, the optical-tracker SDK migration with the tablet protocol and robot integration, and the product structure covering license verification and optional-feature gating. From June to August 2026 I migrated the optical-tracker SDK from v6 to v7.1.2, merging five core DLLs into a single DtSkadi.dll, and built a product-license scheme with product and option gating, PC binding, and an issuing tool. Customer-provided AI modules (landmarks, treatment position, coil-angle optimization) connect through an adapter boundary that is updated by swapping a folder, with an angle-optimization UI, progress display and cancellation, project reset, and multiple-instance prevention. The tablet TCP protocol is a port of the C++ NaviClient protocol a colleague wrote. For a health-technology R&D programme, also owned the registration workflow, result panel and matrix export, and tracker-SDK integration improvements of a depth-camera (LiDAR/ToF) registration program (C++, Qt, VTK).',
          teamResult: 'AT&C owns license operations and adoption. I designed the core structure; a colleague built specific screens.',
          evidence: 'The evidence is the license-gated deployment build, a regression-test suite grown issue by issue, and coordinate-transform and registration logs.',
          limitation: 'No clinical efficacy, quantitative accuracy, or regulatory status is claimed, and patient data stays out of this case.',
          collaboration: 'Integrated customer-provided AI models into the application and agreed on registration, target, and communication responsibilities and evaluation-data definitions. Reference-coordinate quality issues led to a remeasurement request; model training and development remain separate responsibilities.',
          mediaAlt: 'TMS robot system running on an exhibition stand with a robot arm, treatment chair, coil, and navigation displays.', mediaCaption: 'Demonstration of the TMS coil-navigation robot system on an exhibition stand: robot arm, treatment chair, coil, and navigation displays in one setup.',
          status: 'Verified · Completed (handed over 2026.08)', cardProblem: 'Tie devices in different coordinate frames into one product flow.', cardOwnedRole: 'Led the workflow, registration engine, device integration, and product structure.', cardEvidence: 'A license-gated build and a regression-test suite.', problemSummary: 'Tie the tracker, tablet, and robot into one navigation product.', ownedRole: 'Led the workflow, registration engine, device integration, and product structure.', verifiedEvidence: 'The license-gated deployment build and issue-tracked regression tests are the evidence; no clinical outcome is claimed.', visualAlt: 'TMS coil-navigation robot system on an exhibition stand.', visualCaption: 'TMS coil-navigation robot system demonstrated on an exhibition stand.'
        }
      },
      blocks: [
        { key: 'navigation-ui-workflow', type: 'system', translations: { ko: { heading: '내비게이션 UI 워크플로', body: '홈 화면 여섯 메뉴가 DICOM 적재부터 재구성·정합·표적 설정·실시간 세션까지 단계를 게이팅하고, 조준은 과녁 뷰와 거리·기울기 안내로 합니다.' }, en: { heading: 'Navigation UI workflow', body: 'Six Home-screen menus gate the run from DICOM load through reconstruction, registration, and targets to the live session, with crosshair aiming.' } } },
        { key: 'coordinate-registration-chain', type: 'text', translations: { ko: { heading: '좌표 변환·정합 엔진', body: '영상·환자·트래커·코일 변환 체인을 명시하고, ICP 정합을 세 가지 모드로 나눴습니다.' }, en: { heading: 'Coordinate and registration engine', body: 'Image, patient, tracker, and coil transforms stay explicit; ICP offers three modes.' } } },
        { key: 'device-system-integration', type: 'evidence', translations: { ko: { heading: '장치·시스템 통합', body: '트래커 SDK 이전, 태블릿 TCP 프로토콜과 로봇 연동을 구현했습니다. 광학 추적 SDK는 v6에서 v7.1.2로 옮겼고, 고객 제공 AI 모듈은 폴더 교체로 갱신하는 어댑터 경계로 연결했습니다. 2026년 통합 협의에서는 정합을 NeuroPilot로 일원화하고 타겟 파일·자세 정보·동기화 요구를 나눴습니다. 과제 참여는 2024.07부터, NeuroPilot 저장소의 주 구현 기록은 2025.07부터입니다.' }, en: { heading: 'Device and system integration', body: 'Implemented the tracker SDK migration, tablet TCP protocol, and robot interfaces. Moved the optical-tracking SDK from v6 to v7.1.2 and connected customer-provided AI modules through an adapter boundary updated by swapping a folder. Integration discussions in 2026 consolidated registration in NeuroPilot and separated target-file, pose-data, and synchronization requirements. Programme participation began in July 2024; the main NeuroPilot repository implementation is recorded from July 2025.' } } },
        { key: 'clinical-product-boundary', type: 'limitation', translations: { ko: { heading: '임상·제품 경계', body: '2026-06-01에는 기준 좌표 로딩·3D 마커 표시, 표적별 거리·RMSE 계산과 CSV 내보내기를 구현했습니다. 샘플 검토에서 해부학 영역 매핑과 기준 좌표 품질 문제를 확인해, 타겟 정의 문서와 프로토콜에 따른 재측정을 요청했습니다. 정량평가 화면은 납품본에서 분리해 평가 전용 브랜치 도구로 유지하며, 2026-08 이관 후에는 자문으로 참여합니다. 비교 기능 구현과 최종 평가의 성립은 별개이며, 임상적 유효성·정량 정확도·인허가 상태는 주장하지 않습니다.' }, en: { heading: 'Clinical and product boundary', body: 'By 1 June 2026 I had implemented reference-coordinate loading, 3D markers, per-target distance and RMSE calculation, and CSV export. Sample review exposed anatomical-region mapping and reference-coordinate quality issues, so I requested target definitions and remeasurement under a protocol still to be agreed. The quantitative-evaluation screen is kept out of the delivered build and kept as a tool in a separate evaluation branch; after the August 2026 handover I take part as an adviser. Implementing the comparison tool does not establish a valid final evaluation; no clinical efficacy, quantitative accuracy, or regulatory status is claimed.' } } }
      ]
    }),
    project({
      slug: 'respiratory-surface-guidance', tier: 'spatial-computing', period: '2026.06 – present', evidenceState: 'ongoing', lifecycleState: 'research',
      capabilityKeys: ['registration', 'sensor-fusion', 'medical-navigation'], route: 'projects/respiratory-surface-guidance/',
      tech: ['ToF camera', 'Structured light', 'Qt', 'VTK', 'OpenCV', 'C++20', 'ICP'],
      media: {
        lead: { id: 'respiratory-surface-guidance-lead-01', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-lead-01.png', width: 1280, height: 720, callouts: [{ n: 1, x: 0.168, y: 0.254, translations: { ko: { label: 'Raw 연속 녹화' }, en: { label: 'Raw continuous recording' } } }, { n: 2, x: 0.449, y: 0.264, translations: { ko: { label: '점군 위 ROI 상자' }, en: { label: 'ROI box on the point cloud' } } }, { n: 3, x: 0.934, y: 0.343, translations: { ko: { label: '시간 노이즈 σ 판독값' }, en: { label: 'Temporal-noise σ readout' } } }, { n: 4, x: 0.871, y: 0.799, translations: { ko: { label: 'ROI 깊이 시계열' }, en: { label: 'ROI depth time series' } } }] },
        gallery: [
          { id: 'respiratory-surface-guidance-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-01.png', translations: { ko: { caption: '치료 세션에서 표면유도가 맡는 자리 — 전날 레퍼런스 표면, 당일 셋업 오차 확인, 치료 중 실시간 감시', alt: '전날·당일·치료 중 세 단계로 나눈 표면유도 워크플로우 도해' }, en: { caption: 'Where surface guidance sits in a session: reference surface the day before, setup check on the day, live monitoring during treatment', alt: 'Diagram of the surface-guidance workflow in three stages: day before, treatment day, during treatment' } } },
          { id: 'respiratory-surface-guidance-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-02.png', translations: { ko: { caption: '검증에 사용한 상용 3D 센서 5종 — ToF 3종, 구조광 1종, 액티브 스테레오 1종', alt: '책상 위에 나란히 놓인 상용 3D 깊이 센서 다섯 대' }, en: { caption: 'The five commercial 3D sensors put through validation: three ToF, one structured-light, one active-stereo', alt: 'Five commercial 3D depth sensors lined up on a desk' } } },
          { id: 'respiratory-surface-guidance-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-03.png', translations: { ko: { caption: '센서 5종의 거리별 정밀도 σ·실측 fps·유효 픽셀 비율(본인 측정)', alt: '상용 3D 센서 5종의 거리별 정밀도 σ, 실측 fps, 유효 픽셀 비율 실측표' }, en: { caption: 'Measured precision σ, delivered fps, and fill rate for the five sensors by distance (author-measured)', alt: 'Table of measured precision, frame rate, and fill rate for five commercial 3D sensors by distance' } } },
          { id: 'respiratory-surface-guidance-gallery-04', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-04.png', translations: { ko: { caption: '실측에서 나온 운용 조건 네 가지 — 근거리 노출, 워밍업, 재현성, 노출 단위 불일치', alt: '센서 검증에서 확인한 운용 조건 네 가지를 정리한 도해' }, en: { caption: 'Four operating conditions the measurements produced: near-field exposure, warm-up, repeatability, mismatched exposure units', alt: 'Figure summarising four operating conditions found during sensor validation' } } },
          { id: 'respiratory-surface-guidance-gallery-05', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-05.png', translations: { ko: { caption: '원거리 트랙 — 여러 시점의 점군을 병합해 표면을 만들고 보정용 STL 기준 좌표계에 정합합니다 — 도해의 CT 정합 단계는 다음 단계(계획)', alt: '천장 센서, 부분 점군 병합, 표면 재구성, CT 정합 네 단계를 보여주는 도해(마지막 CT 정합 단계는 계획 단계 개념)' }, en: { caption: 'Far-field track: merge point clouds from several viewpoints, reconstruct the surface, register it to the calibration-STL reference frame — the CT-registration step shown is a planned next step', alt: 'Diagram of four steps: ceiling sensors, partial point-cloud merge, surface reconstruction, CT registration (planned-step concept)' } } },
          { id: 'respiratory-surface-guidance-gallery-06', type: 'image', status: 'approved', publicPath: 'assets/projects/respiratory-surface-guidance/respiratory-surface-guidance-gallery-06.png', translations: { ko: { caption: '근거리 트랙 — 흉·복부 ROI 깊이를 호흡 파형으로 바꾸고 B1 지표(진폭 오차·잔차·상관)를 산출합니다 — 도해의 게이팅 윈도우 단계는 다음 단계(계획)', alt: '깊이 카메라, 흉부·복부 ROI, 정규화된 호흡 파형과 게이팅 윈도우(계획 단계 개념) 밴드를 보여주는 도해' }, en: { caption: 'Near-field track: chest and abdomen ROI depth becomes a respiratory waveform, and the B1 metrics (amplitude error, residual, correlation) are computed on it — the gating-window step shown is a planned next step', alt: 'Diagram of a depth camera, chest and abdomen ROIs, a normalised respiratory waveform, and a gating-window band (planned-step concept)' } } }
        ]
      },
      pdf: { ko: 'assets/pdfs/respiratory-surface-guidance-ko.pdf', en: 'assets/pdfs/respiratory-surface-guidance-en.pdf' },
      pdfSequence: {
        middle: ['two-track-optics', 'dtdepthscan', 'validation-protocol', 'measured-findings'],
        evidenceId: 'respiratory-surface-guidance-lead-01',
        diagram: {
          kind: 'surface-gating-chain',
          translations: {
            ko: { title: '두 광학 트랙이 셋업 지표와 호흡 파형으로 모인다', nodes: ['3D 광학 센서', '원거리 — 표면 재구성·STL 기준 정합', '근거리 — ROI 깊이·호흡 파형', '셋업 오차 지표 · 게이팅(계획)'] },
            en: { title: 'Two optical tracks converging on setup metrics and a respiratory waveform', nodes: ['3D optical sensors', 'Far field: surface reconstruction, STL-referenced registration', 'Near field: ROI depth and respiratory waveform', 'Setup-error metrics · gating (planned)'] }
          }
        }
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '환자 체표면을 광학 3D로 읽는 SGRT 광학 파트를 국산 센서 스택으로',
          tags: ['ToF', 'Structured light', 'Qt · VTK', 'OpenCV', 'ICP', 'KLT'],
          brief: {
            problem: ['촬영·피부 마킹 없이 위치·호흡 파악', '센서별 거리·정확도 근거부터 필요'],
            did: ['센서 검증 실험 총괄', '검증 도구 DtDepthScan 개발', '호흡 파형 정량(B0·B1)·STL 기준 ICP'],
            result: ['센서 5종·5거리·55회 실측표', '재현성 ±0.05 mm, σ 50프레임 수렴'],
            team: ['4DCT 재구성·영상유도·임상 자문 분담']
          },
          points: ['원거리: 점군 병합 → STL 기준 ICP 정합', '근거리: 흉·복부 ROI 깊이 → 호흡 파형', 'Raw 연속 녹화로 실측 fps·σ·유효 픽셀', '0.5 m 기본 노출 IR 포화 확인', '콜드스타트 σ 최대 1.7배 악화 확인', '게이팅·CT 정합: 다음 단계(계획)'],
          sceneCaption: '표면유도 호흡추적 개념도(합성 형상)'
        },
        en: {
          thesis: 'The optical part of SGRT, reading the body surface in 3D, on a domestic sensor stack',
          tags: ['ToF', 'Structured light', 'Qt · VTK', 'OpenCV', 'ICP', 'KLT'],
          brief: {
            problem: ['Position and breathing without imaging or skin marks', 'Needed per-sensor range and precision evidence first'],
            did: ['Led the sensor validation experiments', 'Built the DtDepthScan validation tool', 'Breathing waveform metrics (B0, B1), STL-referenced ICP'],
            result: ['5 sensors × 5 distances, 55 measured runs', 'Repeatability ±0.05 mm; σ converged by 50 frames'],
            team: ['Consortium covers 4DCT, image guidance, clinical advice']
          },
          points: ['Far range: merged point clouds → STL-referenced ICP', 'Near range: chest/abdomen ROI depth → breathing waveform', 'Raw recording for measured fps, σ, valid-pixel ratio', 'Default exposure saturates IR at 0.5 m', 'Cold-start σ up to 1.7× worse', 'Gating and CT registration (planned): next stage'],
          sceneCaption: 'Surface-guided breathing tracking concept (synthetic geometry)'
        }
      },
      // Web-only one-minute film (scripts/film/); excluded from the PDF source digest.
      film: {
        path: 'assets/films/respiratory-surface-guidance.mp4',
        poster: 'assets/films/respiratory-surface-guidance.webp',
        durationSeconds: 60,
        ko: {
          caption: '1분 소개 영상: 3D 재현(합성 형상)과 실제 화면, 실측 자료',
          alt: '센서 검증실에서 3D 깊이 센서들이 흉부 모형을 거리별로 재고 호흡 파형을 그리는 3D 재현 영상',
          cues: [
            { start: 0.5, end: 4.8, text: '표면유도 호흡추적 — 광학 파트' },
            { start: 5, end: 9.3, text: '촬영과 피부 마킹 없이 위치와 호흡을 파악해야 합니다' },
            { start: 9.5, end: 13.8, text: '먼저 센서별 거리와 정확도 근거가 필요했습니다' },
            { start: 14, end: 18.5, text: '센서 5종을 5개 거리에서 55회 측정했습니다' },
            { start: 18.7, end: 23.2, text: '연속 녹화로 fps, 편차, 유효 픽셀을 쟀습니다' },
            { start: 23.4, end: 27.9, text: '먼 거리에서는 점군을 기준 모델에 정합합니다' },
            { start: 28.1, end: 32.6, text: '가까운 거리에서는 흉부와 복부의 깊이를 읽습니다' },
            { start: 32.8, end: 37.3, text: '깊이 변화가 호흡 파형이 됩니다' },
            { start: 37.5, end: 41.8, text: '흉부와 복부의 호흡 파형을 정량화했습니다' },
            { start: 42, end: 47.8, text: '검증 도구 DtDepthScan을 개발했습니다' },
            { start: 48, end: 53.8, text: '재현성 ±0.05 mm, 편차는 50프레임에서 수렴' },
            { start: 54, end: 59.5, text: '다음 단계: 게이팅(계획), CT 정합(계획)' }
          ]
        },
        en: {
          caption: 'One-minute film: 3D reconstruction (synthetic geometry), real screens and measurements',
          alt: 'A 3D reconstruction of a sensor test room where depth sensors measure a torso phantom at several distances and a breathing waveform is drawn',
          cues: [
            { start: 0.5, end: 4.8, text: 'Surface-guided respiratory tracking — the optical part' },
            { start: 5, end: 9.3, text: 'Position and breathing must be read without imaging or skin marks' },
            { start: 9.5, end: 13.8, text: 'Evidence on range and accuracy per sensor had to come first' },
            { start: 14, end: 18.5, text: 'Five sensors, five distances, 55 runs' },
            { start: 18.7, end: 23.2, text: 'Raw recordings gave measured fps, deviation and valid pixels' },
            { start: 23.4, end: 27.9, text: 'At long range, point clouds are registered to a reference' },
            { start: 28.1, end: 32.6, text: 'At close range, chest and abdomen depth is read' },
            { start: 32.8, end: 37.3, text: 'Depth change becomes a breathing waveform' },
            { start: 37.5, end: 41.8, text: 'Chest and abdominal waveforms were quantified' },
            { start: 42, end: 47.8, text: 'I built DtDepthScan, the validation tool' },
            { start: 48, end: 53.8, text: 'Repeatability ±0.05 mm; deviation settles by 50 frames' },
            { start: 54, end: 59.5, text: 'Next stage: gating (planned) and CT registration (planned)' }
          ]
        }
      },
      // Web-only 3D figure (js/scenes/sgrt-poc.js); excluded from the PDF source digest.
      scene3d: {
        name: 'sgrt-poc',
        poster: 'assets/3d/sgrt-poc.webp',
        translations: {
          ko: { caption: '호흡 추적 PoC 개념도(1차년도 센서 검증 단계, 파형은 예시): 3D 깊이 센서가 흉부 ROI 깊이를 읽어 호흡 파형으로 바꾸는 파형 정량 장면입니다(게이팅은 계획). 치료 장비는 그리지 않았습니다.', alt: '삼각대 위 3D 깊이 센서가 앉은 사람의 흉부 ROI를 보고, 옆 화면에 호흡 파형과 게이팅(계획) 예시가 그려지는 3D 개념도' },
          en: { caption: 'Concept of the breathing-tracking proof of concept (first-year sensor groundwork; illustrative waveform): a 3D depth sensor reads chest-ROI depth, which becomes a respiratory waveform (waveform quantification; gating is planned). No treatment equipment is shown.', alt: '3D concept of a tripod-mounted depth sensor viewing the chest ROI of a seated person, with a respiratory waveform and a gating (planned) example on a nearby display' }
        }
      },
      translations: {
        ko: {
          title: '표면유도 호흡추적 (SGRT)', shortTitle: '표면유도 호흡추적', eyebrow: '컴퓨터비전·3D 공간 컴퓨팅 · 방사선치료 연구',
          thesis: '환자 체표면을 광학 3D로 읽어 셋업 정합 지표와 호흡 파형 정량을 만드는 표면유도 방사선치료(SGRT)의 광학 파트를 국산 센서 스택으로 구성합니다.',
          summary: 'K-LINAC 대과제(주관 한국전기연구원, 세부주관 ETRI)의 디지트랙 위탁 연구로, 원거리 표면 재구성과 근거리 실시간 호흡 추적을 상용 3D 센서로 구현하는 초기 단계 연구입니다. 1차년도 센서·알고리즘 검증 단계는 완료했고 2차년도를 기다립니다. 상용 시스템은 센서·알고리즘 선택 근거를 공개하지 않아, 국산 스택은 그 근거부터 직접 만들어야 합니다.',
          problem: '치료 중 환자의 위치와 호흡을 추가 촬영이나 피부 마킹 없이 알아야 합니다. 어떤 센서가 어느 거리에서 얼마나 정확한지부터 직접 재야 했습니다.',
          role: '센서 검증 실험을 총괄하고, 그 실험을 하려고 자체 검증 도구 DtDepthScan(Qt·VTK·OpenCV)을 먼저 만들었습니다 — Raw 연속 녹화와 취득 시각 기록, ROI 깊이 시계열, σ·실측 fps·유효 픽셀 비율 자동 산출, 외부 교차 검증용 PLY·CSV 내보내기. 센서 컨트롤러 5종(RealSense·Helios2·NSL·Orbbec·Basler)을 추상화하고, 정밀도 탭(KLT ROI 추적·ROI 시계열)과 표면 재구성 탭(보정용 STL 기준 좌표, 대응점 + point-to-surface ICP, PLY에는 RMS·inlier 기준으로 승인한 위치만 병합)을 구현했습니다. 호흡 추적은 median Z → 변위 → 5샘플 이동 중앙값 → 1 Hz 저역통과로 파형을 만들고, B0는 포즈 모델이 제안한 몸통 ROI를 사용자가 확인하며, 진폭 오차·잔차·상관 지표(B1)를 산출합니다. --self-test 자체 검사를 제공합니다. 센서 인터페이스와 전송 프로토콜 정의, 과제 실무도 담당합니다. 게이팅 판정·하드웨어 트리거·계획 CT와의 정합은 이 버전 범위 밖(다음 단계)입니다.',
          teamResult: '컨소시엄이 4DCT 재구성, 영상유도 체계, 임상 자문을 나눠 맡습니다. 과제 전체 성과를 개인 성과로 쓰지 않습니다.',
          evidence: '실리콘 인체 팬텀을 0.5~3.0 m 다섯 구간에서 상용 3D 센서 5종으로 총 55회, 회당 500프레임 측정해 정밀도 σ·실측 fps·유효 픽셀 비율을 냈습니다. 반복 재현성은 ±0.05 mm였고 σ는 약 50프레임에서 수렴했습니다. 이 실측표와 DtDepthScan 화면이 본인 측정 근거입니다.',
          limitation: '1차년도 센서·알고리즘 검증 단계는 완료했고 2차년도를 기다립니다. 임상 성능이나 과제 목표 달성을 주장하지 않고 과제 목표치·연구비·타 기관 지표는 싣지 않습니다.',
          collaboration: '연구기관과 센서·표면·호흡 추적 인터페이스와 평가 준비를 협의합니다. 측정 결과, 문헌값, 추정치와 미측정 항목을 구분하고 센서 확보·실험 조건을 후속 검증의 선행 조건으로 남겼습니다.',
          mediaAlt: 'DtDepthScan 측정 화면 — 팬텀 점군 위에 지정한 ROI 상자와 시간 노이즈 σ 판독값.', mediaCaption: '자체 검증 도구 DtDepthScan으로 실리콘 인체 팬텀을 재는 화면입니다. 점군 위 ROI에서 평균 깊이와 시간 노이즈 σ를 실시간으로 산출합니다. 장비 시리얼과 주소는 가렸습니다.',
          status: '진행 중 · 연구', cardProblem: '추가 촬영 없이 환자 표면과 호흡을 읽는 광학 파트를 국산 센서로 구성합니다.', cardOwnedRole: '센서 검증 실험·검증 도구·호흡 추적 알고리즘·인터페이스를 담당합니다.', cardEvidence: '센서 5종 거리별 정밀도 실측표; 임상 성능은 주장하지 않습니다.', problemSummary: '광학 표면 기반 셋업 정합 지표와 호흡 파형 정량을 국산 센서로 만듭니다.', ownedRole: '센서 검증·검증 도구·호흡 추적 알고리즘·프로토콜을 담당합니다.', verifiedEvidence: '본인이 측정한 센서 정밀도·fps·Fill rate 표가 근거입니다.', visualAlt: '센서 정밀도 실측표.', visualCaption: '센서 5종 거리별 정밀도 실측표.'
        },
        en: {
          title: 'Surface-guided Respiratory Tracking (SGRT)', shortTitle: 'Surface-guided Respiratory Tracking', eyebrow: 'Computer Vision & 3D Spatial Computing · Radiotherapy Research',
          thesis: 'Build the optical part of surface-guided radiotherapy — patient-surface setup-registration metrics and respiratory-waveform quantification — on a domestic 3D sensor stack.',
          summary: 'An early-stage research assignment contracted to DIGITRACK within the K-LINAC programme (led by KERI, imaging sub-project led by ETRI): far-field surface reconstruction and near-field real-time breathing tracking with commercial 3D sensors. The first-year sensor and algorithm validation stage is complete, and the second year is awaited. Commercial systems do not publish the reasoning behind their sensor and algorithm choices, so a domestic stack has to build that evidence itself.',
          problem: 'Patient position and breathing must be known during treatment without extra imaging or skin marks.',
          role: 'Lead the sensor validation campaign, which first required building the in-house tool DtDepthScan (Qt, VTK, OpenCV): raw continuous recording with acquisition timestamps, ROI depth time series, automatic σ, delivered fps and fill rate, and PLY/CSV export for cross-checking elsewhere. Then abstract five sensor controllers (RealSense, Helios2, NSL, Orbbec, Basler) and implement a precision tab (KLT ROI tracking, ROI time series) and a surface-reconstruction tab (calibration STL as reference frame, correspondence plus point-to-surface ICP, PLY merge of only the poses approved on RMS and inlier criteria). Breathing tracking runs median Z → displacement → 5-sample moving median → 1 Hz low-pass; B0 takes an automatic torso ROI proposed by a pose model for the user to confirm; the amplitude-error, residual and correlation metrics (B1) are computed. A --self-test check is provided. Also define the sensor interface and transport protocol and run day-to-day project work. Gating decisions, hardware trigger and registration to the planning CT are out of scope of this version (next stage).',
          teamResult: 'Consortium partners own 4DCT reconstruction, the image-guidance framework, and clinical advice. Programme-level results are not attributed to me.',
          evidence: 'A silicone body phantom measured at five distances from 0.5 to 3.0 m with five commercial 3D sensors, 55 runs of 500 frames each, gave precision σ, delivered fps, and fill rate; repeats agreed to within ±0.05 mm. That table and the DtDepthScan captures are my own measurements.',
          limitation: 'First-year sensor and algorithm validation is complete and the second year is awaited; no clinical performance or programme-target achievement is claimed, and programme targets, budgets, and metrics of other institutions are not published here.',
          collaboration: 'Coordinate sensor, surface, and respiratory-tracking interfaces and evaluation preparation with research partners. Measured results, literature values, estimates, and unmeasured items are distinguished, with equipment availability and experimental conditions recorded as prerequisites for follow-up validation.',
          mediaAlt: 'DtDepthScan measurement screen with an ROI box on the phantom point cloud and the temporal-noise σ readout.', mediaCaption: 'The in-house validation tool DtDepthScan measuring a silicone body phantom: mean depth and temporal noise σ are computed live from the ROI on the point cloud. Device serial and address are masked.',
          status: 'Ongoing · Research', cardProblem: 'Read patient surface and breathing without extra imaging, on domestic sensors.', cardOwnedRole: 'Own sensor validation, the validation tool, the breathing-tracking algorithm, and interfaces.', cardEvidence: 'Five-sensor precision table by distance; no clinical claim.', problemSummary: 'Surface-based setup-registration metrics and respiratory-waveform quantification on domestic sensors.', ownedRole: 'Own sensor validation, tooling, tracking algorithm, and protocol.', verifiedEvidence: 'Self-measured precision, fps, and fill-rate table.', visualAlt: 'Sensor precision measurement table.', visualCaption: 'Five-sensor precision table by distance.'
        }
      },
      blocks: [
        { key: 'two-track-optics', type: 'system', translations: { ko: { heading: '두 트랙으로 나눈 광학', body: '원거리 센서는 점군을 병합해 표면을 만들고 보정용 STL 기준 좌표계에 정합하며, 근거리 센서는 흉·복부 ROI 깊이를 호흡 파형으로 바꿉니다.' }, en: { heading: 'Two optical tracks', body: 'Far-field sensors merge point clouds into a surface and register it to the calibration-STL reference frame; near-field sensors turn chest and abdomen ROI depth into a respiratory waveform.' } } },
        { key: 'dtdepthscan', type: 'text', translations: { ko: { heading: '검증 도구를 먼저 만들었다', body: '카메라 계층을 추상화해 어떤 센서든 같은 절차를 돌립니다. 취득 시각을 남긴 Raw 연속 녹화로 실측 fps를 재고, ROI 깊이 시계열에서 σ와 유효 픽셀 비율을 자동 산출하며, PLY·CSV로 내보내 교차 검증합니다.' }, en: { heading: 'The tool came first', body: 'Abstracting the camera layer lets any sensor run the same procedure. Timestamped raw recording gives delivered fps, ROI depth time series yield σ and fill rate automatically, and PLY and CSV export allow cross-checking elsewhere.' } } },
        { key: 'validation-protocol', type: 'list', translations: { ko: { heading: '다섯 대를 같은 절차로 재다', items: ['실리콘 인체 팬텀 고정, 0.5~3.0 m 다섯 거리', '센서 5종·조건 스윕 포함 총 55회', '회당 500프레임 연속 취득', '재현성 ±0.05 mm, σ 50프레임 수렴'] }, en: { heading: 'One procedure, five sensors', items: ['Silicone body phantom, five distances 0.5-3.0 m', 'Five sensors and condition sweeps, 55 runs', '500 frames per run', 'Repeatability ±0.05 mm, σ settles by 50 frames'] } } },
        { key: 'measured-findings', type: 'evidence', translations: { ko: { heading: '숫자보다 조건이 남았다', body: '더 오래 쓸 결과는 운용 조건이었습니다. 0.5 m에서 기본 노출은 IR 포화로 측정이 안 되고, 콜드스타트 σ는 열평형 대비 최대 1.7배 나빠집니다. 둘 다 실시간 모듈의 설계 입력이 됐습니다.' }, en: { heading: 'The conditions outlived the numbers', body: 'The operating conditions will outlast the σ table. At 0.5 m the default exposure saturates the IR return and no depth is produced, and from a cold start σ is up to 1.7 times worse than at thermal steady state. Both became design inputs for the real-time module.' } } },
        { key: 'research-boundary', type: 'limitation', translations: { ko: { heading: '연구 경계', body: '1차년도 센서·알고리즘 검증 단계를 마쳤고 2차년도를 기다리는 상태입니다. 후속 검토에서는 필터 지연 추정과 전체 시스템 지연 실측을 구분했습니다. 센서 확보와 새 측정이 필요한 전체 체인 지연·보정판 검출 단차는 미확인 항목으로 남겼으며, 임상 성능이나 과제 목표 달성을 주장하지 않습니다.' }, en: { heading: 'Research boundary', body: 'The first-year sensor and algorithm validation stage is complete and the second year is awaited. Follow-up work distinguishes estimated filter delay from measured end-to-end system latency. Full-chain latency and calibration-target depth-step detection still require equipment and new measurements; no clinical performance or programme-target achievement is claimed.' } } }
      ]
    }),
    project({
      slug: 'skadi-tracking-software', tier: 'spatial-computing', period: '2023.02 – present', evidenceState: 'ongoing', lifecycleState: 'ongoing',
      capabilityKeys: ['medical-navigation', 'registration'], route: 'projects/skadi-tracking-software/', caseLayout: 'product-console',
      tech: ['SKADI', 'C++', 'Python API', '3D Slicer', 'Optical tracking'],
      media: {
        lead: {
          id: 'skadi-desktop-marker-files-01', type: 'image', status: 'approved', publicPath: 'assets/projects/skadi-tracking-software/skadi-desktop-marker-files-01.png',
          translations: {
            ko: { caption: '데스크톱 앱의 마커 정의와 파일 작업 화면', alt: '마커 형상을 정의하고 파일을 불러오거나 저장하는 SKADI 데스크톱 앱 화면' },
            en: { caption: 'Marker definition and file work in the desktop app', alt: 'SKADI desktop-app screen for defining marker geometry and opening or saving files' }
          }
        },
        gallery: [
          { id: 'skadi-desktop-tracker-6dof-01', type: 'image', status: 'approved', publicPath: 'assets/projects/skadi-tracking-software/skadi-desktop-tracker-6dof-01.png', width: 1152, height: 588, callouts: [{ n: 1, x: 0.252, y: 0.048, translations: { ko: { label: '트래커 연결 상태' }, en: { label: 'Tracker connection status' } } }, { n: 2, x: 0.227, y: 0.395, translations: { ko: { label: '마커 정의 표' }, en: { label: 'Marker definition table' } } }, { n: 3, x: 0.486, y: 0.255, translations: { ko: { label: '실시간 추적 화면' }, en: { label: 'Live tracking view' } } }, { n: 4, x: 0.812, y: 0.306, translations: { ko: { label: '6DoF 보기' }, en: { label: '6DoF view' } } }], translations: { ko: { caption: '트래커 연결 상태와 실시간 6DoF 확인 화면', alt: '장치 식별값과 좌표 수치를 가린 상태에서 트래커 연결과 실시간 6DoF 보기를 보여주는 SKADI 데스크톱 앱' }, en: { caption: 'Tracker status and real-time 6DoF view', alt: 'SKADI desktop app showing tracker connection and a real-time 6DoF view with device identifiers and coordinate values hidden' } } },
          { id: 'skadi-medical-tray-01', type: 'image', status: 'approved', publicPath: 'assets/projects/skadi-tracking-software/skadi-medical-tray-01.png', translations: { ko: { caption: '의료 통합에서 사용하는 비식별 트레이', alt: '얼굴과 식별 정보를 제외하고 마커가 부착된 의료 통합용 트레이만 보여주는 화면' }, en: { caption: 'De-identified tray used in the medical integration', alt: 'Medical-integration view showing only a marker-equipped tray, with faces and identifying information excluded' } } },
          { id: 'skadi-medical-ct-workspace-01', type: 'image', status: 'approved', publicPath: 'assets/projects/skadi-tracking-software/skadi-medical-ct-workspace-01.png', translations: { ko: { caption: '의료 통합의 비식별 CT 작업 화면', alt: '식별 정보와 좌표 수치를 가린 3D Slicer 기반 CT 작업 화면' }, en: { caption: 'De-identified CT workspace in the medical integration', alt: '3D Slicer based CT workspace with identifying information and coordinate values hidden' } } },
          { id: 'skadi-industrial-robot-field-01', type: 'image', status: 'approved', publicPath: 'assets/projects/skadi-tracking-software/skadi-industrial-robot-field-01.png', translations: { ko: { caption: '산업 확장의 로봇 추적 현장', alt: '사람과 식별 표식을 제외한 로봇 추적 시험 현장' }, en: { caption: 'Robot-tracking field setup for the industrial extension', alt: 'Robot-tracking test setup with people and identifying marks excluded' } } }
        ]
      },
      productHistory: {
        translations: {
          ko: { body: '공개 자료의 Viewer는 이 제품의 이전 명칭이고 MarkerEditor는 같은 데스크톱 앱 안의 마커 정의·파일 작업 화면입니다.' },
          en: { body: 'In public material, Viewer is the former name of this product, and MarkerEditor is the marker-definition and file-work surface within the same desktop app.' }
        }
      },
      consoleModules: [
        {
          key: 'desktop-app', evidenceIds: ['skadi-desktop-marker-files-01', 'skadi-desktop-tracker-6dof-01'],
          translations: {
            ko: { title: 'SKADI 데스크톱 앱', summary: '마커 정의·파일 작업과 트래커 연결·6DoF 상태 확인을 하나의 제품 흐름에서 다룹니다.', ownedRole: 'MarkerEditor의 마커 좌표 입력 검증을 구현하고 데스크톱 앱의 유지보수·배포와 사용 문서를 맡았습니다. 마커 빌더·캘리브레이션 화면 개선, 마커 간 거리·각도 체커, 피봇 캘리브레이션, 트래커 FPS 측정 도구, SDK 7.1.2 대응도 구현했습니다. 2026-07 안정화로 카메라 오픈 오류 분기 세분화, 연결 진단 로그, FPS 측정 입력 반영 수정을 했습니다.', teamBoundary: '광학 추적 장치와 마커·기구 하드웨어 설계는 팀의 결과입니다.' },
            en: { title: 'SKADI desktop app', summary: 'One product flow covers marker definition and file work, tracker connection, and 6DoF status inspection.', ownedRole: 'I implemented MarkerEditor marker-coordinate input validation and own desktop-app maintenance, releases, and user documentation. I also improved the marker builder and calibration screens and added a marker-to-marker distance and angle checker, pivot calibration, a tracker FPS measurement tool, and SDK 7.1.2 support. The 2026-07 stabilisation added finer camera-open error branches, a connection diagnostic log, and a fix so the FPS measurement honours its duration input.', teamBoundary: 'The optical tracker and marker or instrument hardware are team results.' }
          }
        },
        {
          key: 'api', evidenceIds: ['skadi-desktop-tracker-6dof-01'],
          translations: {
            ko: { title: 'SKADI API', summary: '응용은 DtSkadi.dll의 OpenEx()로 연결을 시작하고, 성공과 오류 결과를 분리해 준비 상태 또는 처리된 오류로 전이합니다.', ownedRole: 'DtSkadi.dll 통합과 OpenEx() 오류 분기를 정리해 실패 뒤 잘못된 상태로 진행하지 않도록 했고, 공개 API 문서와 통합 지원을 맡았습니다. Python SDK 바인딩 번들도 새 SDK 버전에 맞춰 갱신했습니다(2026-08 SKADI API 7 대응 포함).', teamBoundary: 'API를 사용하는 최종 의료·산업 응용과 제품 성능은 팀·협력자의 결과입니다.' },
            en: { title: 'SKADI API', summary: 'An application starts the connection through OpenEx() in DtSkadi.dll, then branches to either a ready state or a handled error.', ownedRole: 'I structured the DtSkadi.dll integration and OpenEx() error branch so failure stops before an invalid state, and I own public API documentation and integration support. I also updated the Python SDK binding bundle for new SDK versions, including the 2026-08 update for SKADI API 7.', teamBoundary: 'Final medical or industrial applications and product performance belong to the team and partners.' }
          }
        }
      ],
      apiFlow: {
        nodes: ['Application', 'DtSkadi.dll', 'OpenEx()'], outcomes: ['Ready', 'Error handled'],
        changeNoteHref: 'https://digitrack.notion.site/Ver-7-1-2026-02-20-3071183735e080219c11ed0d51ea5b4f?pvs=25',
        translations: {
          ko: { title: '응용 연결 흐름', summary: '단일 진입점의 성공·오류 결과를 명시적으로 나눕니다.', changeNoteLabel: '공개 API 변경 기록' },
          en: { title: 'Application connection flow', summary: 'The single entry point makes the success and error outcomes explicit.', changeNoteLabel: 'Public API change note' }
        }
      },
      applicationTracks: [
        {
          key: 'medical', kind: 'primary', evidenceIds: ['skadi-medical-tray-01', 'skadi-medical-ct-workspace-01'],
          translations: {
            ko: { title: '의료 통합', summary: '같은 데스크톱 앱과 API를 비식별 트레이 및 3D Slicer CT 작업 화면에 연결해 수술내비게이션 통합 경계를 확인했습니다.', ownedRole: '추적 API와 데스크톱 앱의 연결, 공개 문서와 Slicer 통합 지원을 맡았습니다.', teamBoundary: '임상 워크플로와 최종 수술내비게이션 응용은 팀·협력자의 결과이며 임상 효과를 개인 성과로 주장하지 않습니다.' },
            en: { title: 'Medical integration', summary: 'The same desktop app and API connect to a de-identified tray and 3D Slicer CT workspace to check the surgical-navigation integration boundary.', ownedRole: 'I own the tracking API and desktop-app connection, public documentation, and Slicer integration support.', teamBoundary: 'The clinical workflow and final surgical-navigation application are team and partner results; no clinical effect is claimed as my result.' }
          }
        },
        {
          key: 'industrial', kind: 'extension', evidenceIds: ['skadi-industrial-robot-field-01'],
          translations: {
            ko: { title: '산업 확장', summary: '같은 6DoF 추적 계층을 로봇 말단과 목표 마커의 좌표 관계에 적용해 정밀 도킹 응용의 통합을 지원했습니다.', ownedRole: '추적 API와 좌표 통합 지원을 맡았습니다.', teamBoundary: '로봇 제어와 최종 도킹 동작은 팀·고객의 응용 결과이며 제품 성능이나 고객 성과를 개인 성과로 주장하지 않습니다.' },
            en: { title: 'Industrial extension', summary: 'The same 6DoF tracking layer was applied to the coordinate relationship between robot-end and target markers to support precision-docking integration.', ownedRole: 'I own tracking-API and coordinate-integration support.', teamBoundary: 'Robot control and the final docking behavior are team and customer application results; product performance or customer outcomes are not claimed as mine.' }
          }
        }
      ],
      publicResources: [
        { type: 'documentation', href: 'https://digitrack.notion.site/SKADI-Viewer-6a6710e4f7ba4d0b970376d07539e4c7', translations: { ko: { title: 'SKADI Viewer 문서', description: '장치 연결, 마커 편집, 실시간 추적과 Viewer 사용 흐름을 설명합니다.' }, en: { title: 'SKADI Viewer documentation', description: 'Explains device connection, marker editing, real-time tracking, and the Viewer workflow.' } } },
        { type: 'product', href: 'https://digitrack.co.kr/business/products/3d-position-sensor/3', translations: { ko: { title: 'SKADI Viewer 제품 페이지', description: 'Viewer 제품군의 공개 소개와 적용 범위를 확인할 수 있습니다.' }, en: { title: 'SKADI Viewer product page', description: 'Public overview and application scope for the Viewer product family.' } } },
        { type: 'documentation', href: 'https://digitrack.notion.site/SKADI-API-36c9be89b97b4dd58026021f95b06744', translations: { ko: { title: 'SKADI API 문서', description: '추적 응용이 사용하는 공개 API 진입점과 통합 흐름을 설명합니다.' }, en: { title: 'SKADI API documentation', description: 'Explains the public API entry point and integration flow used by tracking applications.' } } },
        { type: 'product', href: 'https://digitrack.co.kr/business/products/3d-position-sensor/4', translations: { ko: { title: 'SKADI API 제품 페이지', description: 'SKADI API의 공개 제품 개요와 응용 경계를 확인할 수 있습니다.' }, en: { title: 'SKADI API product page', description: 'Public product overview and application boundary for the SKADI API.' } } }
      ],
      links: [
        { href: 'https://digitrack.notion.site/Ver-7-1-2026-02-20-3071183735e080219c11ed0d51ea5b4f?pvs=25', translations: { ko: { label: '공개 API 변경 기록' }, en: { label: 'Public API change note' } } }
      ],
      pdf: { ko: 'assets/pdfs/skadi-tracking-software-ko.pdf', en: 'assets/pdfs/skadi-tracking-software-en.pdf' },
      pdfSequence: {
        middle: ['desktop-app', 'api-stability', 'medical-integration', 'industrial-extension'],
        evidenceId: 'skadi-desktop-marker-files-01',
        diagram: {
          kind: 'tracking-sdk-stack',
          translations: {
            ko: { title: 'SKADI API 연결 흐름', nodes: ['Application', 'DtSkadi.dll', 'OpenEx()', 'Ready / Error handled'] },
            en: { title: 'SKADI API connection flow', nodes: ['Application', 'DtSkadi.dll', 'OpenEx()', 'Ready / Error handled'] }
          }
        }
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '광학 마커 추적·좌표 변환 앱과 API — 수술 도구·로봇 추적의 기반',
          tags: ['SKADI', 'C++', 'Python API', '3D Slicer', '광학 추적'],
          brief: {
            problem: ['응용마다 추적 장치 연결·상태 처리가 제각각'],
            did: ['DtSkadi.dll 통합·OpenEx() 오류 분기', 'MarkerEditor 검증·캘리브레이션 도구', '유지보수·배포·문서·통합 지원'],
            result: ['열기 실패 뒤 크래시 방지', '의료·로봇 추적 응용에 연결'],
            team: ['장치·광학·기구 설계, 최종 응용']
          },
          sections: {
            history: { items: ['Viewer = 이 앱의 이전 명칭', 'MarkerEditor = 마커 정의·파일 작업 화면'] },
            'desktop-app': { items: ['마커 정의·파일 작업', '트래커 연결·6DoF 상태 확인', '2026-07 안정화: 연결 진단 로그 등'], owned: '입력 검증·마커 빌더·거리·각도 체커·피봇 캘리브레이션·FPS 도구·SDK 7.1.2' },
            api: { items: ['DtSkadi.dll OpenEx()로 연결 시작', '성공·오류 결과 분리 → 준비 또는 처리된 오류', '2026-08 SKADI API 7 Python 바인딩 갱신'], owned: 'OpenEx() 오류 분기·공개 API 문서·Python SDK 번들' },
            medical: { items: ['비식별 트레이·3D Slicer CT 화면 연결', '수술내비게이션 통합 경계 확인'], owned: '추적 API·데스크톱 앱 연결, Slicer 통합 지원' },
            industrial: { items: ['로봇 말단·목표 마커 좌표 관계', '정밀 도킹 응용 통합 지원'], owned: '추적 API·좌표 통합 지원' }
          },
          sceneCaption: '광학 추적 장치와 마커 개념도(합성 형상)'
        },
        en: {
          thesis: 'Optical marker tracking and transform app plus API — the base for tool and robot tracking',
          tags: ['SKADI', 'C++', 'Python API', '3D Slicer', 'Optical tracking'],
          brief: {
            problem: ['Each application handled tracker connection and state its own way'],
            did: ['DtSkadi.dll integration, OpenEx() error branches', 'MarkerEditor validation and calibration tools', 'Maintenance, releases, docs, integration support'],
            result: ['Crash path after a failed open closed', 'Connected to medical and robot tracking apps'],
            team: ['Device, optics, instrument design; final applications']
          },
          sections: {
            history: { items: ['Viewer = earlier name of this app', 'MarkerEditor = marker definition and file screen'] },
            'desktop-app': { items: ['Marker definition and file work', 'Tracker connection and 6DoF state', '2026-07 stabilisation: connection diagnostic log'], owned: 'Input validation, marker builder, checker, pivot calibration, FPS tool, SDK 7.1.2' },
            api: { items: ['DtSkadi.dll OpenEx() starts the connection', 'Success and error split → ready or handled error', '2026-08 Python binding bundle for SKADI API 7'], owned: 'OpenEx() error branches, public API docs, Python SDK bundle' },
            medical: { items: ['Anonymized tray and 3D Slicer CT screen', 'Surgical-navigation integration boundary checked'], owned: 'Tracking API and desktop-app link, Slicer integration support' },
            industrial: { items: ['Robot end-effector to target-marker frames', 'Precision docking integration support'], owned: 'Tracking API and coordinate integration support' }
          },
          sceneCaption: 'Optical tracker and marker concept (synthetic geometry)'
        }
      },
      // Web-only 3D figure (js/scenes/skadi.js); excluded from the PDF source digest.
      scene3d: {
        name: 'skadi',
        poster: 'assets/3d/skadi.webp',
        translations: {
          ko: { caption: '광학 추적 원리 개념도: SKADI의 카메라 2대와 IR LED가 도구의 반사 마커 4개를 보고 도구의 위치·회전(6DoF)을 계산합니다.', alt: '두 렌즈와 IR LED 고리가 있는 추적기에서 도구의 반사 마커 4개로 광선이 이어지는 3D 개념도' },
          en: { caption: 'Concept of the optical-tracking principle: the two cameras and IR LEDs of SKADI see four reflective markers on a tool and compute its position and orientation (6DoF).', alt: '3D concept of a tracker with two lenses and IR LED rings, with rays to four reflective markers on a tool' }
        }
      },
      translations: {
        ko: {
          title: 'SKADI 데스크톱 앱·API', shortTitle: 'SKADI 데스크톱 앱·API', eyebrow: '컴퓨터비전·3D 공간 컴퓨팅 · 광학 위치추적',
          thesis: '광학 마커 추적과 좌표 변환을 맡는 SKADI 데스크톱 앱과 API가 수술 도구 추적과 로봇 추적 응용의 기반이 되는 구조를 설명합니다.',
          summary: '마커 정의·파일 작업과 실시간 6DoF 상태를 한 데스크톱 앱에서 다루고, DtSkadi.dll API를 의료 수술내비게이션과 로봇 추적 응용에 연결합니다.',
          problem: '광학 트래커를 응용에 연결하려면 마커 정의, 장치 상태, API 열기 실패와 추적 좌표 전달을 예측 가능한 제품 인터페이스로 다뤄야 합니다.',
          role: 'DtSkadi.dll을 응용에 통합하고 OpenEx()의 오류 분기를 정리해 열기 실패 뒤 잘못된 상태로 진행하며 발생하던 크래시를 방지했습니다. MarkerEditor 입력 검증과 마커 빌더·캘리브레이션·체커·피봇 캘리브레이션·FPS 측정 기능을 구현하고, 데스크톱 앱과 API의 유지보수·배포, Python SDK 바인딩 번들 갱신, 공개 문서와 통합 지원을 맡았습니다.',
          teamResult: '장치 하드웨어와 광학·기구 설계, 의료·산업 최종 응용, 로봇 제어, 영업과 고객 성과는 팀·협력자의 결과입니다. 제품 성능·임상 효과·판매 성과를 개인 성과로 주장하지 않습니다.',
          evidence: '마커 정의·파일 작업, 트래커 상태·6DoF, 비식별 의료 트레이, CT 작업 화면, 로봇 추적 현장까지 실제 화면 다섯 종이 근거입니다.',
          limitation: '공개 자료는 제품 인터페이스와 통합 경계만 다룹니다. 얼굴, 장치 ID, 좌표값, 로고, 버전, 라이선스 경로와 성능 평가는 제외했습니다. 특정 오류 분기 개선은 모든 장시간 종료 문제의 해소를 뜻하지 않으며, API 유지보수·응용 통합과 원천 API 전체의 개발 소유권을 구분합니다.',
          collaboration: '광학·하드웨어 설계자와 응용 개발자 사이에서 SDK 버전·빌드·추적 좌표 전달을 맞추고 설치·사용 안내와 원격 지원을 맡았습니다. 반복 종료 문제는 재현 경로·조치·잔여 이슈를 구분해 기록했습니다.',
          mediaAlt: '마커 형상을 정의하고 파일을 불러오거나 저장하는 SKADI 데스크톱 앱 화면.', mediaCaption: '데스크톱 앱의 마커 정의와 파일 작업 화면입니다.',
          status: '진행 중', cardProblem: '데스크톱 앱에서 API를 거쳐 의료·산업 응용까지 하나의 추적 제품 흐름으로 연결합니다.', cardOwnedRole: '데스크톱 앱·API 안정성, 공개 문서와 통합 지원을 담당합니다.', cardEvidence: '앱 2종, 의료 2종, 산업 1종의 승인된 실제 화면.', problemSummary: '데스크톱 앱과 API를 의료·산업 응용에 연결합니다.', ownedRole: '데스크톱 앱·API 유지보수와 통합 지원을 맡습니다.', verifiedEvidence: '승인된 실제 화면 다섯 종이 근거입니다.', visualAlt: 'SKADI 데스크톱 앱과 API의 제품 흐름.', visualCaption: '데스크톱 앱 → API → 의료 통합 → 산업 확장.'
        },
        en: {
          title: 'SKADI Desktop App & API', shortTitle: 'SKADI Desktop App & API', eyebrow: 'Computer Vision & 3D Spatial Computing · Optical Tracking',
          thesis: 'The SKADI desktop app and API handle optical marker tracking and coordinate transformation, and form the base layer for surgical instrument tracking and robot-tracking applications.',
          summary: 'The desktop app handles marker definition, file work, and real-time 6DoF status, while the DtSkadi.dll API connects to surgical-navigation and robot-tracking applications.',
          problem: 'Connecting an optical tracker to applications requires predictable product interfaces for marker definition, device state, API-open failures, and delivery of tracked transforms.',
          role: 'Integrated DtSkadi.dll into applications, separated OpenEx() error branches so an open failure no longer continued into an invalid state and crash, and implemented MarkerEditor input validation plus marker builder, calibration, checker, pivot-calibration, and FPS-measurement features. I maintain and release the desktop app and API, update the Python SDK binding bundle, and own public documentation and integration support.',
          teamResult: 'Device hardware, optical and mechanical design, final medical and industrial applications, robot control, sales, and customer outcomes belong to the team and partners. Product performance, clinical effects, and sales outcomes are not claimed as my results.',
          evidence: 'Five approved real screens cover marker definition and file work, tracker status and 6DoF, a de-identified medical tray, the CT workspace, and the robot-tracking field setup.',
          limitation: 'The public material covers only product interfaces and integration boundaries. Faces, device IDs, coordinate values, logos, versions, licence paths, and performance assessments are excluded. Fixing a particular error branch does not establish that every long-running shutdown issue is resolved. API maintenance and application integration are distinct from authorship of the entire core API.',
          collaboration: 'Aligned SDK versions, builds, and tracked-transform delivery between optical and hardware designers and application developers, and provided installation guidance and remote support. Recurring shutdown issues were documented with reproduction steps, actions taken, and unresolved items.',
          mediaAlt: 'SKADI desktop-app screen for defining marker geometry and opening or saving files.', mediaCaption: 'Marker definition and file work in the desktop app.',
          status: 'Ongoing', cardProblem: 'Connect the desktop app through the API to medical and industrial tracking applications.', cardOwnedRole: 'Own desktop-app and API stability, public documentation, and integration support.', cardEvidence: 'Two app, two medical, and one industrial approved real screens.', problemSummary: 'Connect the desktop app and API to medical and industrial applications.', ownedRole: 'Own desktop-app and API maintenance and integration support.', verifiedEvidence: 'Five approved real screens.', visualAlt: 'SKADI desktop-app and API product flow.', visualCaption: 'Desktop app → API → medical integration → industrial extension.'
        }
      },
      blocks: [
        { key: 'desktop-app', type: 'system', translations: { ko: { heading: '데스크톱 앱', body: '마커 정의·파일 작업과 트래커 연결·6DoF 상태 확인을 한 제품 안에서 다룹니다.' }, en: { heading: 'Desktop app', body: 'One product handles marker definition and file work, tracker connection, and 6DoF status inspection.' } } },
        { key: 'api-stability', type: 'evidence', translations: { ko: { heading: 'OpenEx() 안정성', body: 'DtSkadi.dll 통합에서 OpenEx() 성공·오류 결과를 분리하고 실패 뒤 잘못된 상태로 진행하지 않게 해 크래시를 방지했습니다. 광학·하드웨어 설계자와 응용 개발자 사이에서 SDK 버전·빌드·추적 좌표 전달을 맞추고 설치·사용 안내와 원격 지원을 맡았습니다. 반복 종료 문제는 재현 경로·조치·잔여 이슈를 구분해 기록했습니다.' }, en: { heading: 'OpenEx() stability', body: 'In the DtSkadi.dll integration, OpenEx() success and error results are separated so failure stops before an invalid state and crash. Aligned SDK versions, builds, and tracked-transform delivery between optical and hardware designers and application developers, and provided installation guidance and remote support. Recurring shutdown issues were documented with reproduction steps, actions taken, and unresolved items.' } } },
        { key: 'medical-integration', type: 'text', translations: { ko: { heading: '의료 통합', body: '비식별 트레이와 CT 작업 화면까지 추적 소프트웨어의 통합 경계를 확인했습니다.' }, en: { heading: 'Medical integration', body: 'The tracking-software integration boundary was checked through the de-identified tray and CT workspace.' } } },
        { key: 'industrial-extension', type: 'limitation', translations: { ko: { heading: '산업 확장 경계', body: '추적 API와 좌표 통합 지원은 내 역할이고, 로봇 제어와 최종 도킹 동작은 팀·고객의 응용 결과입니다.' }, en: { heading: 'Industrial-extension boundary', body: 'I own tracking-API and coordinate-integration support; robot control and final docking behavior are team and customer application results.' } } }
      ]
    }),
    project({
      slug: 'unmanned-forklift', tier: 'robotics', period: '2025.11 – present', evidenceState: 'ongoing', lifecycleState: 'ongoing',
      capabilityKeys: ['sensor-fusion', 'registration'], route: 'projects/unmanned-forklift/',
      tech: ['C++', 'Zenoh', 'BehaviorTree.CPP', 'ToF', 'RGB', 'SAM3', 'Jetson AGX Orin', '2D LiDAR', 'DINOv2', 'Isaac Sim'],
      media: {
        lead: { id: 'unmanned-forklift-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-clip-01.mp4' },
        video: { id: 'unmanned-forklift-clip-01', type: 'video', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-clip-01.mp4' },
        poster: { id: 'unmanned-forklift-poster-01', type: 'image', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-poster-01.png' },
        gallery: [
          { id: 'unmanned-forklift-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-gallery-01.png', width: 1600, height: 900, callouts: [{ n: 1, x: 0.394, y: 0.678, translations: { ko: { label: '팔레트' }, en: { label: 'Pallet' } } }, { n: 2, x: 0.631, y: 0.628, translations: { ko: { label: '포크 정렬' }, en: { label: 'Fork alignment' } } }, { n: 3, x: 0.325, y: 0.367, translations: { ko: { label: '바닥 경로 표시선' }, en: { label: 'Floor path markings' } } }], translations: { ko: { caption: '팔레트 진입 직전의 포크 정렬 — 풀 시나리오 테스트', alt: '시험장 바닥의 팔레트 앞에 포크를 정렬한 무인지게차' }, en: { caption: 'Fork alignment just before pallet entry during the full-scenario test', alt: 'Autonomous forklift aligning its forks in front of a pallet on the test floor' } } },
          { id: 'unmanned-forklift-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-gallery-02.png', translations: { ko: { caption: '궤적 추종 주행 테스트 — 시험장 전경', alt: '시험장 바닥의 경로 표시선을 따라 주행하는 무인지게차 원경' }, en: { caption: 'Trajectory-following drive test, wide view of the test site', alt: 'Wide view of the autonomous forklift following a marked path on the test floor' } } },
          { id: 'unmanned-forklift-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/unmanned-forklift/unmanned-forklift-gallery-03.png', translations: { ko: { caption: '포크 승강 테스트 — 카트 들어올리기', alt: '파란 카트를 포크로 들어올린 무인지게차' }, en: { caption: 'Fork-lift test lifting a cart', alt: 'Autonomous forklift lifting a blue cart with its forks' } } },
        ]
      },
      pdf: { ko: 'assets/pdfs/unmanned-forklift-ko.pdf', en: 'assets/pdfs/unmanned-forklift-en.pdf' },
      pdfSequence: {
        middle: ['sensor-coordinate-chain', 'perception-to-policy', 'integration-evidence', 'field-boundary'],
        evidenceId: 'unmanned-forklift-clip-01',
        diagram: {
          kind: 'sensor-convergence',
          translations: {
            ko: { title: '다중 센서에서 안전 정책으로의 수렴', nodes: ['ToF·RGB 보정·SAM3', 'LiDAR 센서 통합', '비전 서보잉·BT 액션', '안전 정책·Zenoh'] },
            en: { title: 'Multi-sensor convergence to safety policy', nodes: ['ToF–RGB calibration and SAM3', 'LiDAR sensor integration', 'Vision servoing and BT actions', 'Safety policy and Zenoh'] }
          }
        }
      },
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '수술 내비게이션의 좌표 정합을 로봇 센서와 안전 판단에 적용',
          tags: ['C++', 'Zenoh', 'DINOv2', 'ToF · RGB', 'SAM3', 'Jetson AGX Orin'],
          brief: {
            problem: ['센서마다 다른 좌표·주기', '안전 판단용 공통 흐름 필요'],
            did: ['대차 인식·DINOv2 분류·액션 워크플로우', '비전 서보잉·로딩 액션 행동트리 통합', '센서 통합 서비스·안전 관리자 초기 설계'],
            result: ['고객 현장 시험 운용(고객사 비공개)', 'ToF↔RGB 시각차 p95 16.6 ms(191프레임)'],
            team: ['측위·차량 제어·미션 관리 담당', '시스템 통합·현장 검증']
          },
          points: ['SAM3 분할·바퀴쌍 pose 인식', 'DINOv2 top-3 분류, 24종 → 8프로파일', 'ToF↔RGB 3단계 보정, ChArUco 보드', '비전 서보잉·approach_plane(실험)', '경고·정지 구역과 E-STOP 래칭', 'Isaac Sim 디지털트윈(실험)'],
          sceneCaption: '안전 관리자 초기 설계 개념도(합성 형상)'
        },
        en: {
          thesis: 'Surgical-navigation registration applied to robot sensors and safety decisions',
          tags: ['C++', 'Zenoh', 'DINOv2', 'ToF · RGB', 'SAM3', 'Jetson AGX Orin'],
          brief: {
            problem: ['Each sensor in its own frame and rate', 'Needed one flow usable for safety decisions'],
            did: ['Cart recognition, DINOv2 classifier, action workflow', 'Visual servoing and loading actions in the behaviour tree', 'Sensor fusion service, initial safety manager design'],
            result: ['Customer-site trial operation (customer undisclosed)', 'ToF↔RGB timing gap p95 16.6 ms (191 frames)'],
            team: ['Localization, vehicle control, mission management', 'System integration and field validation']
          },
          points: ['SAM3 segmentation, wheel-pair pose', 'DINOv2 top-3 classifier, 24 types → 8 profiles', 'Three-stage ToF↔RGB calibration, ChArUco board', 'Vision servoing, approach_plane (experimental)', 'Warning/stop zones and E-STOP latching', 'Isaac Sim digital twin (experimental)'],
          sceneCaption: 'Initial safety-manager design concept (synthetic geometry)'
        }
      },
      // Web-only 3D figure (js/scenes/fk-safety.js); excluded from the PDF source digest.
      scene3d: {
        name: 'fk-safety',
        poster: 'assets/3d/fk-safety.webp',
        translations: {
          ko: { caption: '안전 관리자 초기 설계 개념도(기본 도형): 센서별 경고 구역은 감속, 정지 구역은 정지, 가장 안쪽 E-STOP 구역은 래칭 — 이후 팀이 액션별 안전 프로파일로 확장', alt: '안전 관리자 초기 설계의 3D 개념도: 지게차 주위의 경고·정지 구역 가운데 가장 안쪽 E-STOP 구역에 사람이 들어와 E-STOP이 래칭되는 장면' },
          en: { caption: 'Initial safety-manager design concept (primitive shapes): per-sensor warning zones slow the vehicle, stop zones stop it, and the innermost E-STOP zone latches — later extended by the team into per-action safety profiles', alt: '3D concept of the initial safety-manager design: warning and stop zones around a forklift, with E-STOP latched as a person enters the innermost E-STOP zone' }
        }
      },
      translations: {
        ko: {
          title: '무인지게차 다중 센서 정합', shortTitle: '무인지게차 센서 정합', eyebrow: '로보틱스·자동화 · 다중 센서',
          thesis: '수술 내비게이션의 좌표 정합을 로봇 센서와 안전 판단에 적용합니다.',
          summary: 'Jetson 기반 대차 인식·분류·액션 워크플로우(SAM3 분할, ToF–RGB 3단계 보정, DINOv2 대차 분류, 비전 서보잉)와 센서 통합, 안전 관리자 초기 설계를 Zenoh 기반 사내 미들웨어 위에서 하나의 통합 흐름으로 연결했습니다. 2026.02 Windows 프로토타입 → 2026.04 팀 레포 → 2026.07 Set3 기준선 → Jetson 운영 저장소 이관 단계를 거쳤고, 현재 고객 현장 시험 운용 중입니다(고객사명 비공개).',
          problem: '센서별 데이터가 서로 다른 좌표와 주기로 들어와 안전 판단에 쓰일 수 있는 공통 흐름이 필요했습니다.',
          role: 'AI 비전 대차 인식·분류·액션 워크플로우를 맡았습니다. 인식은 Jetson 비전 서비스(dotori_vision)에서 SAM3 "cart/wheel/floor" 프롬프트 분할로 바퀴쌍 중점 pose를 구하고, ToF–RGB 3단계 보정 사슬(RGB 왜곡 → ToF↔RGB → 카메라↔포크, 25×25 ChArUco 보드, 포크 보드 기울기 검증 5.51° → 0.69°)로 좌표를 잇습니다. 대차 분류기는 같은 마스크로 대차를 오려 DINOv2-S 특징을 만들고 갤러리 최근접 top-3를 내며, 대차 24종을 제어 프로파일 8묶음으로 나눕니다(오프라인 top-1 99.5% / 2,010 질의, 폰 영상 24종 기준이며 로봇 카메라 질의는 아직 검증하지 않았습니다. Basler 풍 증강을 쓰고 DINOv3 비교는 연구용입니다). 작업자는 PDA 후보 3장에서 확인하고, 선택된 프로파일 값으로 측정·정렬·삽입·들기 액션이 이어집니다. 바닥 평면은 SAM3 마스크와 ToF RANSAC의 A/B 비교, 바닥 반사 signed-height gate, 안쪽 caster 오선택 fail-close로 다루고, RequestImage/RequestPointCloud TCP API를 제공합니다. 비전 서보잉 액션(approach_cart_rgbd, check_fork_alignable)을 구현해 팀의 행동트리에 통합했고, approach_plane_lidar/tof는 개발·실험 단계입니다(실차 벽 1회). Isaac Sim 디지털트윈(RTX LiDAR·CAN 모의·운영자 콘솔, RCS 전체 스택 E2E drive_arc, 2026-07~08)은 실험 프로토타입입니다. 여러 센서를 하나의 3D 점유 출력으로 묶는 센서 통합 서비스와 마스트 LiDAR 표면 검출을 만들었고, 안전 관리자(safety_manager)의 설계와 초기 구현(센서별 경고·정지 구역과 E-STOP 래칭)을 맡았으며 이후 팀이 액션별 안전 프로파일로 확장했습니다. 지도·미션 도구는 팀이 만든 현장 도구와 연동합니다.',
          teamResult: '측위(반사판 측위 스캐너 포함), 차량 제어·하드웨어 추상화, 미션 관리, 행동트리 프레임워크, 포인트클라우드 발행기, 안전 관리자의 후속 정책 확장은 팀원이 맡았고, 팀은 시스템 통합과 현장 검증을 수행했습니다. 생산 운영, 배포 성공, 고객 성과로 확대하지 않습니다.',
          evidence: '시험장 테스트 영상·사진, 캡처별 센서 비교 기록, 현장 시험에서 본인이 잰 측정값이 근거입니다. 아래 통합 근거에서 시각차와 외부 파라미터 측정의 조건·축별 차이를 함께 설명합니다.',
          limitation: '공개 클립과 사진은 시험장 테스트 장면입니다. 4.66 s·0.71 m는 현장 시험에서 본인이 잰 값이고 분류 정확도는 오프라인 폰 영상 기준입니다. 생산 운영 성과나 고객 성과는 주장하지 않습니다.',
          collaboration: '차량 제어, 측위, 미션, 안전, 현장 검증 담당자와 공동 통합합니다. 미들웨어는 ROS 2 방식의 패턴을 따르는 Zenoh 기반 사내 구현입니다.',
          mediaAlt: '3D 뷰·카메라 영상·신호 플롯이 함께 표시된 무인지게차 비전 서보잉 테스트 녹화 화면.', mediaCaption: '무인지게차 DOTORI의 비전 서보잉 테스트 화면 녹화입니다(3D 뷰·카메라 영상·신호 플롯).',
          status: '진행 중 · 고객 현장 시험 운용', cardProblem: '다중 센서 좌표를 정합해 안전 판단과 차량 시스템에 연결합니다.', cardOwnedRole: '대차 인식·분류(SAM3·DINOv2), ToF–RGB 보정, 비전 서보잉·로딩 액션, 센서 통합, 안전 관리자 초기 설계를 맡았습니다.', cardEvidence: '시험장 테스트의 비전 서보잉 화면 녹화·주행·적재 사진과 현장 시험 본인 측정값이 근거입니다.', problemSummary: '다중 센서 좌표를 안전 판단과 차량 시스템에 연결합니다.', ownedRole: '대차 인식·분류, 3단계 보정, 비전 서보잉 액션, 센서 통합, 안전 관리자 초기 설계를 담당했습니다.', verifiedEvidence: '시험장 테스트의 비전 서보잉 화면 녹화·주행·적재 사진과 현장 시험에서 본인이 잰 측정값을 공개 근거로 제시합니다.', visualAlt: '무인지게차 비전 서보잉 테스트 녹화.', visualCaption: '비전 서보잉 테스트 화면 녹화 클립.'
        },
        en: {
          title: 'Multi-sensor Registration for an Autonomous Forklift', shortTitle: 'Autonomous Forklift Registration', eyebrow: 'Robotics & Automation · Multi-sensor System',
          thesis: 'Apply the coordinate registration used in surgical navigation between the robot, cameras, and sensors, and connect perception to safety decisions and the vehicle system.',
          summary: 'Connected a Jetson-based cart recognition, classification, and action workflow (SAM3 segmentation, three-stage ToF–RGB calibration, DINOv2 cart classifier, vision servoing), sensor integration, and the initial safety-manager design into one flow on Zenoh-based in-house middleware. It moved from a Windows prototype (2026.02) to the team repository (2026.04), the Set3 baseline (2026.07), and the Jetson operations repository, and is now in customer-site trial operation (customer not named).',
          problem: 'Sensor streams arrived in different coordinates and cycles and needed a common flow usable by safety decisions.',
          role: 'Owned the AI-vision cart recognition, classification, and action workflow. For recognition, the Jetson vision service (dotori_vision) uses SAM3 "cart/wheel/floor" prompt segmentation to get the wheel-pair midpoint pose, tied together by a three-stage ToF–RGB calibration chain (RGB distortion, ToF↔RGB, camera↔fork) on a 25×25 ChArUco board; the fork-board tilt check went from 5.51° to 0.69°. The cart classifier crops the cart with the same mask, extracts DINOv2-S features, and returns the nearest-gallery top-3, mapping 24 cart types onto 8 control profiles (offline top-1 99.5% on 2,010 queries from phone video of 24 types; robot-camera queries are not yet validated; Basler-style augmentation is used, and the DINOv3 comparison is research only). The operator confirms among three PDA candidate images, and the chosen profile values drive the measure, align, insert, and lift actions. The floor plane is handled by an A/B comparison of the SAM3 mask against ToF RANSAC, a floor-reflection signed-height gate, and fail-close on inner-caster mis-selection; a RequestImage/RequestPointCloud TCP API is provided. Implemented the vision-servoing actions (approach_cart_rgbd, check_fork_alignable) and integrated them into the team\'s behaviour trees; approach_plane_lidar/tof is at the development and experiment stage (one real-vehicle run against a wall). The Isaac Sim digital twin (RTX LiDAR, CAN simulation, operator console, full RCS stack end-to-end drive_arc, July-August 2026) is an experimental prototype. Built the sensor-integration service with a fused 3D occupancy output and mast-LiDAR surface detection, and designed and initially implemented the safety manager (per-sensor warning and stop zones with E-STOP latching), which the team later extended into per-action safety profiles. Map and mission tooling is integrated with the field tools the team built.',
          teamResult: 'Localisation (including the reflector-based positioning scanner), vehicle control and hardware abstraction, mission management, the behaviour-tree framework, the point-cloud publisher, and later safety-manager policy extensions were owned by team members; the team performed system integration and field validation. This is not presented as production operation, deployment success, or customer outcomes.',
          evidence: 'Test-ground recordings and photographs, capture-specific sensor comparisons, and my own field-trial measurements provide the evidence. The integration-evidence section below states the timestamp and extrinsic-measurement conditions and differences by axis.',
          limitation: 'The public clip and photos show tests at the test ground. The 4.66 s and 0.71 m values are my own field-trial measurements, and the classification accuracy is based on offline phone video. No production or customer outcomes are claimed.',
          collaboration: 'Vehicle-control, localisation, mission, safety, and field-validation owners integrate the system jointly. The middleware is an in-house Zenoh-based implementation that follows ROS 2-style patterns.',
          mediaAlt: 'Vision-servoing test recording of the autonomous forklift with 3D view, camera feed, and signal plots.', mediaCaption: 'Screen recording of the DOTORI vision-servoing test (3D view, camera feed, signal plots).',
          status: 'Ongoing · Customer-site trial operation', cardProblem: 'Register multi-sensor coordinates and connect them to safety decisions and the vehicle system.', cardOwnedRole: 'Owned cart recognition and classification (SAM3, DINOv2), ToF–RGB calibration, vision-servoing and loading actions, sensor integration, and the initial safety-manager design.', cardEvidence: 'Test-ground vision-servoing recording, driving and loading photos, and my own field-trial measurements are the evidence.', problemSummary: 'Connect registered multi-sensor data to safety decisions and the vehicle system.', ownedRole: 'Owned cart recognition and classification, three-stage calibration, vision-servoing actions, sensor integration, and the initial safety-manager design.', verifiedEvidence: 'Public evidence: test-ground vision-servoing recording, driving and loading photos, and my own field-trial measurements.', visualAlt: 'Autonomous-forklift vision-servoing test recording.', visualCaption: 'Vision-servoing test screen recording clip.'
        }
      },
      blocks: [
        { key: 'sensor-coordinate-chain', type: 'system', translations: { ko: { heading: '센서 좌표 체인', body: 'RGB 왜곡 → ToF↔RGB → 카메라↔포크의 3단계 보정 사슬(25×25 ChArUco 보드, 포크 보드 기울기 5.51° → 0.69°)과 마스트 LiDAR를 차량 좌표에 연결하고, 센서 통합 서비스로 하나의 3D 점유 출력을 만들었습니다. 센서는 안전용 2D LiDAR 3대, 마스트 LiDAR, 반사판 측위 스캐너, ToF(Basler blaze-102), RGB입니다.' }, en: { heading: 'Sensor coordinate chain', body: 'Connected a three-stage calibration chain (RGB distortion, ToF↔RGB, camera↔fork; 25×25 ChArUco board, fork-board tilt 5.51° to 0.69°) and the mast LiDAR to vehicle coordinates, and produced one 3D occupancy output through the sensor-integration service. The sensors are three safety 2D LiDARs, a mast LiDAR, a reflector-based positioning scanner, a ToF camera (Basler blaze-102), and RGB.' } } },
        { key: 'perception-to-policy', type: 'system', translations: { ko: { heading: '인지에서 정책까지', body: 'SAM3 인식 → DINOv2 분류(top-3) → 작업자 확인 → 프로파일 기반 액션으로 이어지는 체인의 결과를 Zenoh로 발행하고 비전 서보잉·로딩 액션을 팀의 행동트리에 통합했으며, 안전 관리자는 센서별 경고·정지 구역과 E-STOP 래칭으로 처음 설계했고 이후 팀이 액션별 안전 프로파일로 확장했습니다.' }, en: { heading: 'Perception to policy', body: 'Published the results of the chain from SAM3 recognition to DINOv2 classification (top-3), operator confirmation, and profile-based actions over Zenoh, integrated vision-servoing and loading actions into the team\'s behaviour trees, and drew up the safety manager\'s initial design as per-sensor warning and stop zones with E-STOP latching, which the team later extended into per-action safety profiles.' } } },
        { key: 'integration-evidence', type: 'evidence', translations: { ko: { heading: '통합 근거', body: '2026-07-29의 191프레임·9.7399초 캡처에서 ToF↔RGB 시각차 p95는 16.592 ms(반올림 16.6 ms)였습니다. 이는 전체 시스템 지연이 아닙니다. 2026-09-11 한 프레임의 외부 파라미터 병진 비교는 기구 모델 대비 x·y 차이 1 mm 이내였지만 z 차이는 약 29 mm여서 전체 3D 정확도로 해석하지 않습니다. 본인 측정으로 오프라인 분류 top-1은 99.5%(2,010 질의, 폰 영상 24종)였고, 현장 시험에서 정면 2 m 측정은 4.66 s(10회 중앙값), 트랙 판독은 0.71 m(줄자 0.75 m)였습니다. 측정 가능 범위 약 1.5~5 m(한계)는 비전 측정의 운용 한계이며 측정 결과가 아닙니다.' }, en: { heading: 'Integration evidence', body: 'In a 191-frame, 9.7399-second capture on 29 July 2026, the ToF↔RGB timestamp difference had a p95 of 16.592 ms (16.6 ms rounded). This is not end-to-end system latency. A single-frame extrinsic-translation comparison on 11 September was within 1 mm of the mechanical model in x and y, but differed by about 29 mm in z; it does not establish overall 3D accuracy. My own measurements: offline classification top-1 99.5% on 2,010 queries (phone video, 24 types); in the field trial, a front 2 m measurement of 4.66 s (median of 10) and a track read of 0.71 m against 0.75 m by tape. The measurable range of about 1.5–5 m (limit) is the operating limit of the vision measurement, not a measured result.' } } },
        { key: 'field-boundary', type: 'limitation', translations: { ko: { heading: '현장 경계', body: '2025년 선행 지게차 현장에서는 오류 관찰·운영지원·인수인계를 맡았고, 자체 DOTORI 참여의 공개 이력은 2025.11부터입니다. 현재 저장소의 구현 기록은 2026년에 이어집니다. 현장 지원과 이후 비전·센서 구현을 구분하며, 시험장 검증을 생산 운영·고객 성과로 확대하지 않습니다.' }, en: { heading: 'Field boundary', body: 'In earlier forklift field work during 2025, I supported operation, issue observation, and handovers. The public record of participation in the in-house DOTORI project begins in November 2025, followed by implementation records in the current repositories during 2026. Field support and later vision/sensor implementation are distinct; test-site validation is not a production or customer outcome.' } } }
      ]
    }),
    project({
      slug: 'ai-build-lab', tier: 'ai-build-lab', period: '2025.05 – present', evidenceState: 'ongoing', lifecycleState: 'ongoing',
      capabilityKeys: ['ai-product-engineering'], route: 'projects/ai-build-lab/',
      tech: ['Electron', 'React', 'TypeScript', 'Tauri', 'Rust', 'Node.js', 'Cloudflare', 'GitHub Actions', 'Agent workflows'],
      media: {
        lead: { id: 'ai-build-lab-lead-01', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-lead-01.png' },
        references: [
          { id: 'multi-cli-work-repository', type: 'repository', status: 'approved', publicPath: 'https://github.com/rafaam11/multi-cli-work' },
          { id: 'harness-manager-repository', type: 'repository', status: 'approved', publicPath: 'https://github.com/rafaam11/harness-manager' },
          { id: 'view-anything-repository', type: 'repository', status: 'approved', publicPath: 'https://github.com/rafaam11/view-anything' },
          { id: 'daegu-bus-repository', type: 'repository', status: 'approved', publicPath: 'https://github.com/rafaam11/public-transportation-info' }
        ],
        gallery: [
          { id: 'ai-build-lab-gallery-01', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-gallery-01.png', translations: { ko: { caption: '한 프로젝트 안에서 PR 리뷰·문서·터미널 두 개를 4분할로 함께 봅니다', alt: 'PR 리뷰 창, 마크다운 편집기, 두 개의 터미널이 4분할로 배치된 앱 화면' }, en: { caption: 'Four panes in one project: pull-request review, a document, and two terminals', alt: 'Application window split into four panes showing a pull-request review, a markdown editor, and two terminals' } } },
          { id: 'ai-build-lab-gallery-02', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-gallery-02.png', translations: { ko: { caption: '같은 프롬프트를 선택한 여러 세션에 한 번에 보냅니다', alt: '프롬프트 입력창 아래에 전송 대상 세션 두 개가 체크된 팬아웃 대화상자' }, en: { caption: 'One prompt sent to several selected sessions at once', alt: 'Fan-out dialog with a prompt field and two target sessions checked' } } },
          { id: 'ai-build-lab-gallery-03', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-gallery-03.png', translations: { ko: { caption: 'PR의 변경 파일과 diff를 앱 안에서 보고 에이전트 리뷰로 넘깁니다', alt: '변경 파일 목록과 diff, 에이전트 리뷰 요청 버튼이 있는 PR 화면' }, en: { caption: 'Changed files and diffs are read in the app, then handed to an agent review', alt: 'Pull-request pane with a changed-file list, a diff view, and agent review buttons' } } },
          { id: 'ai-build-lab-gallery-04', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-gallery-04.png', translations: { ko: { caption: 'harness-manager의 이 PC 공통 탭에서 스킬·지침·환경 항목마다 Claude Code와 Codex의 설정 상태를 함께 봅니다. 항목은 시연용 데이터입니다.', alt: '이름·종류·Claude·Codex 열에 스킬·지침·환경 항목과 설정 일치·설정 차이·대상 아님·설치됨 상태를 나열한 목록과 빈 항목 상세 패널' }, en: { caption: 'The common tab of harness-manager\'s This PC view lists skills, instructions, and environment items with their Claude Code and Codex status side by side. The items are demo data.', alt: 'List with name, type, Claude, and Codex columns showing skills, an instruction, and environment items marked as matching, different, not targeted, or installed, beside an empty item-detail panel' } } },
          { id: 'ai-build-lab-gallery-05', type: 'image', status: 'approved', publicPath: 'assets/projects/ai-build-lab/ai-build-lab-gallery-05.png', translations: { ko: { caption: 'view-anything에서 두 점군(scan-a·scan-b)을 한 장면에 열고 필터와 강체 ICP 정합 설정 패널을 띄웠습니다. 기어박스 점군은 시연용 합성 데이터입니다.', alt: '경계 상자와 좌표축이 표시된 기어박스 점군, 오른쪽 패널의 scan-a.pcd·scan-b.pcd 장면 목록과 SOR·반경 필터, 정합 기준·최대 대응 거리·최대 표본 수 설정' }, en: { caption: 'view-anything with two point clouds (scan-a, scan-b) in one scene and the filter and rigid ICP registration panel open. The gearbox point clouds are synthetic demo data.', alt: 'Gearbox point cloud with a bounding box and axes, and a side panel listing scan-a.pcd and scan-b.pcd with SOR and radius filters and the registration reference, maximum correspondence distance, and maximum sample settings' } } }
        ]
      },
      pdf: { ko: 'assets/pdfs/ai-build-lab-ko.pdf', en: 'assets/pdfs/ai-build-lab-en.pdf' },
      pdfSequence: {
        middle: ['problem-to-product', 'human-ai-boundary', 'public-product-proof', 'privacy-metric-boundary'],
        evidenceId: 'ai-build-lab-lead-01',
        diagram: {
          kind: 'product-loop',
          translations: {
            ko: { title: '문제 발견에서 운영까지의 제품 루프', nodes: ['경험한 마찰', '요구사항·아키텍처', '테스트·수용', '릴리스·운영'] },
            en: { title: 'Product loop from friction to operation', nodes: ['Experienced friction', 'Requirements and architecture', 'Tests and acceptance', 'Release and operation'] }
          }
        }
      },
      links: [
        { href: 'https://github.com/rafaam11/multi-cli-work', translations: { ko: { label: 'multi-cli-work 저장소' }, en: { label: 'multi-cli-work repository' } } },
        { href: 'https://github.com/rafaam11/harness-manager', translations: { ko: { label: 'harness-manager 저장소' }, en: { label: 'harness-manager repository' } } },
        { href: 'https://github.com/rafaam11/view-anything', translations: { ko: { label: 'view-anything 저장소' }, en: { label: 'view-anything repository' } } },
        { href: 'https://github.com/rafaam11/public-transportation-info', translations: { ko: { label: '대구 버스 앱 저장소' }, en: { label: 'Daegu bus app repository' } } }
      ],
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '직접 겪은 문제를 제품으로 — AI는 구현을 증폭하는 수단',
          tags: ['Electron', 'React · TypeScript', 'Tauri · Rust', 'Node.js', 'Cloudflare', 'GitHub Actions'],
          brief: {
            problem: ['반복되는 마찰이 임시 스크립트로 남음'],
            did: ['요구사항·아키텍처·수용 기준 소유', '테스트·릴리스·운영 판단', 'AI는 구현 보조·증폭'],
            result: ['공개 앱 4개의 저장소·테스트·릴리스(개인용 3개는 비공개)']
          },
          points: ['마찰 → 요구사항 → 아키텍처', '수용 기준 → 테스트 → 릴리스 → 운영', '사람: 맥락·수용·릴리스 판단', 'AI: 구현 증폭']
        },
        en: {
          thesis: 'Problems I ran into, turned into products — AI amplifies the implementation',
          tags: ['Electron', 'React · TypeScript', 'Tauri · Rust', 'Node.js', 'Cloudflare', 'GitHub Actions'],
          brief: {
            problem: ['Recurring friction stayed as throwaway scripts'],
            did: ['Own requirements, architecture, acceptance', 'Tests, releases, and operations decisions', 'AI as implementation amplifier'],
            result: ['Four public apps: repos, tests, releases (three private)']
          },
          points: ['Friction → requirements → architecture', 'Acceptance criteria → tests → release → operations', 'Human: context, acceptance, release decisions', 'AI: amplifies implementation']
        }
      },
      translations: {
        ko: {
          title: 'AI Build Lab - 필요한 도구를 직접 만든다', shortTitle: 'AI Build Lab', eyebrow: 'AI 빌드 랩 · 제품 엔지니어링',
          thesis: '직접 겪은 문제를 요구사항, 아키텍처, 수용 기준, 테스트 제품, 릴리스, 운영으로 바꾸고 AI는 구현을 증폭하는 수단으로 사용합니다.',
          summary: '로컬 지식 시스템과 직접 만들어 쓰는 공개 앱 4개(multi-cli-work, harness-manager, view-anything, 대구 버스 정보 앱)와 개인용 앱 3개(비공개: deck, bolt, jk-video-editor)를 하나의 문제-제품 파이프라인으로 묶어 보여줍니다.',
          problem: '자주 겪는 마찰이 임시 스크립트로 남지 않고 반복 사용 가능한 제품 요구사항으로 바뀌어야 했습니다.',
          role: '문제 맥락, 요구사항, 아키텍처, 수용 기준, 테스트, 릴리스, 운영 판단을 소유하고 AI를 구현 보조·증폭 수단으로 사용했습니다.',
          teamResult: '공개 저장소와 릴리스 아티팩트는 확인 가능한 제품 결과이지만 사용자 수, 생산성, 유지보수 효과를 주장하지 않습니다.',
          evidence: 'multi-cli-work 릴리스 빌드와 harness-manager·view-anything의 실제 화면(시연·합성 데이터), 공개 앱 4개의 저장소·테스트·릴리스(개인용 3개는 비공개 저장소라 링크 없음)를 근거로 삼고, 로컬 지식 시스템의 비공개 데이터는 배제합니다.',
          limitation: '로컬 지식 시스템의 원문·개인 데이터를 공개하지 않고 검증되지 않은 사용자·생산성 지표를 주장하지 않습니다. 회사 안에서 만든 사내 도구는 비공개 저장소라 이 사례의 근거에 넣지 않고 이력서에만 적습니다.',
          collaboration: 'AI는 구현 증폭 수단이며 맥락, 아키텍처, 수용 기준, 리뷰와 릴리스 결정은 사람이 소유합니다.',
          mediaAlt: 'multi-cli-work 프로젝트 시작 화면 — PowerShell·Claude Code·Codex·에이전트 세션 시작 버튼과 git 상태·워크트리 카드.', mediaCaption: 'multi-cli-work v1.24 (2026.07 촬영) — 프로젝트 하나에서 CLI·에이전트 세션을 열고 git 상태와 워크트리를 함께 봅니다. 로컬 경로는 블러 처리했습니다.',
          status: '진행 중', cardProblem: '직접 겪은 마찰을 테스트·릴리스·운영되는 도구로 바꿉니다.', cardOwnedRole: '맥락·아키텍처·수용 기준을 소유하고 AI로 구현을 증폭합니다.', cardEvidence: '공개 저장소, 테스트, 릴리스; 비공개 데이터와 지표는 배제합니다.', problemSummary: '직접 겪은 문제를 반복 사용 가능한 제품으로 바꿉니다.', ownedRole: '맥락, 아키텍처, 수용 기준, 릴리스 판단을 소유합니다.', verifiedEvidence: '공개 저장소, 테스트, 릴리스 아티팩트.', visualAlt: 'AI Build Lab 공개 제품 근거.', visualCaption: '비공개 데이터와 지표는 포함하지 않습니다.'
        },
        en: {
          title: 'AI Build Lab - Tools I Needed, Built and Shipped', shortTitle: 'AI Build Lab', eyebrow: 'AI Build Lab · Product Engineering',
          thesis: 'Personally experienced problems become requirements, architecture, acceptance criteria, tested products, releases, and operations; AI amplifies implementation but does not own context or acceptance.',
          summary: 'One combined case connects a local-first knowledge system, four public applications I build and use (multi-cli-work, harness-manager, view-anything, and a Daegu bus-information app), and three private personal apps (deck, bolt, jk-video-editor) through the same problem-to-product loop.',
          problem: 'Recurring friction needed to become reusable product requirements rather than one-off scripts.',
          role: 'Owned problem context, requirements, architecture, acceptance criteria, tests, releases, and operating decisions while using AI to amplify implementation.',
          teamResult: 'Public repositories and release artifacts are observable product results; no user-count, productivity, or maintainability metrics are claimed.',
          evidence: 'Screens from a released multi-cli-work build and from harness-manager and view-anything (demo or synthetic data), together with the repositories, tests, and releases of the four public applications (the three private apps are in private repositories and not linked), provide public-safe evidence; private knowledge data is excluded.',
          limitation: 'Never expose private knowledge-system source data or claim unverified user or productivity metrics. In-house company tools live in private repositories, so they are listed in the CV only and are not used as evidence here.',
          collaboration: 'AI amplifies implementation; people own context, architecture, acceptance criteria, review, and release decisions.',
          mediaAlt: 'multi-cli-work project start screen with PowerShell, Claude Code, Codex, and agent session buttons beside git status and worktree cards.', mediaCaption: 'multi-cli-work v1.24 (captured 2026.07): one project opens CLI and agent sessions alongside git status and worktrees. Local paths are blurred.',
          status: 'Ongoing', cardProblem: 'Turn lived friction into tested, released, and operated tools.', cardOwnedRole: 'Own context, architecture, and acceptance while AI amplifies implementation.', cardEvidence: 'Public repositories, tests, and releases; no private data or unverified metrics.', problemSummary: 'Turn personally experienced problems into reusable products.', ownedRole: 'Own context, architecture, acceptance criteria, tests, and releases.', verifiedEvidence: 'Public repositories, tests, and release artifacts.', visualAlt: 'AI Build Lab public product evidence.', visualCaption: 'Private data and unverified metrics are excluded.'
        }
      },
      subcases: [
        { key: 'llm-wiki', translations: { ko: { title: '로컬 지식 시스템', summary: '개인 데이터를 공개하지 않고 맥락과 검증 경계를 관리합니다.' }, en: { title: 'Local-first knowledge system', summary: 'Manage context and verification boundaries without exposing private data.' } } },
        { key: 'multi-cli-work', translations: { ko: { title: 'multi-cli-work', summary: '복수 AI CLI 세션을 운영하는 데스크톱 앱 — 모바일 원격 동반 앱, 팀 보드와 jk MCP 도구, 진행률·구독 사용량 표시, 워크트리 setup/teardown 기능을 더했습니다.' }, en: { title: 'multi-cli-work', summary: 'Desktop app for operating multiple AI CLI sessions — added a mobile remote companion app, a team board with jk MCP tools, progress and subscription-usage display, and worktree setup/teardown.' } } },
        { key: 'harness-manager', translations: { ko: { title: 'harness-manager', summary: 'Claude Code·Codex 전역 환경을 구성·검증하는 도구 — 재설계로 doctor 대시보드, 설치 엔진·설정 병합, 마켓플레이스, 승인 기반 AI 설정 복구를 갖췄습니다. 초기 대시보드에서 셋업 도구로 바뀌었습니다.' }, en: { title: 'harness-manager', summary: 'Tool that sets up and checks the Claude Code and Codex global environment — redesigned with a doctor dashboard, an install engine with settings merge, a marketplace, and approval-based AI settings repair, moving from an early dashboard to a setup tool.' } } },
        { key: 'view-anything', translations: { ko: { title: 'view-anything', summary: 'Markdown·PDF·3D·점군에 이미지·CSV·텍스트 편집, LAS/LAZ, ICP 정합 품질 보고를 더했습니다(Windows·Linux).' }, en: { title: 'view-anything', summary: 'Added image, CSV, and text editing, LAS/LAZ, and ICP registration quality reports to the Markdown, PDF, 3D, and point-cloud viewer (Windows and Linux).' } } },
        { key: 'daegu-bus', translations: { ko: { title: '대구 버스 정보 앱', summary: '정류장 중심으로 재설계하고 초정밀 위치 지도와 즐겨찾기 위젯을 더해 안정화했습니다.' }, en: { title: 'Daegu bus-information app', summary: 'Redesigned around bus stops, with a high-precision location map and a favourites widget, now stabilised.' } } },
        { key: 'deck', translations: { ko: { title: 'deck', summary: '메모·할 일 PWA입니다. React 19·BlockNote·오프라인·REST API·Android 설치를 지원합니다(비공개 저장소).' }, en: { title: 'deck', summary: 'A notes and to-do PWA with React 19, BlockNote, offline use, a REST API, and Android install (private repository).' } } },
        { key: 'bolt', translations: { ko: { title: 'bolt', summary: '개인 운영 대시보드입니다. Electron+React 공용 renderer, FastAPI 사이드카, Notion 연동으로 구성했습니다(비공개 저장소, 화면 미공개).' }, en: { title: 'bolt', summary: 'A personal operations dashboard built with a shared Electron + React renderer, a FastAPI sidecar, and Notion integration (private repository, no screens shown).' } } },
        { key: 'jk-video-editor', translations: { ko: { title: 'jk-video-editor', summary: 'Electron·Remotion 영상 편집기입니다. 2026.08까지 개발했습니다(비공개 저장소).' }, en: { title: 'jk-video-editor', summary: 'A video editor built with Electron and Remotion, developed through 2026.08 (private repository).' } } }
      ],
      blocks: [
        { key: 'problem-to-product', type: 'system', translations: { ko: { heading: '문제에서 제품까지', body: '마찰을 요구사항, 아키텍처, 수용 기준, 테스트, 릴리스, 운영으로 이었습니다. 2025년 5월 Claude Code 출시 시점부터 시작했고, 2026년 4월부터 Claude Code in Daegu 커뮤니티(약 160명)의 초기 멤버로 활동합니다.' }, en: { heading: 'Problem to product', body: 'Connect friction to requirements, architecture, acceptance, tests, releases, and operations. The work started with the Claude Code launch in May 2025, and since April 2026 I have been an early member of the Claude Code in Daegu community (about 160 people).' } } },
        { key: 'human-ai-boundary', type: 'text', translations: { ko: { heading: '사람과 AI의 경계', body: 'AI는 구현을 증폭하고 사람은 맥락·수용·릴리스 판단을 소유합니다.' }, en: { heading: 'Human-AI boundary', body: 'AI amplifies implementation; people own context, acceptance, and release decisions.' } } },
        { key: 'public-product-proof', type: 'evidence', translations: { ko: { heading: '공개 제품 근거', body: '공개 저장소, 자동화 테스트, 릴리스 아티팩트를 확인 가능한 근거로 삼습니다.' }, en: { heading: 'Public product proof', body: 'Use public repositories, automated tests, and release artifacts as observable evidence.' } } },
        { key: 'privacy-metric-boundary', type: 'limitation', translations: { ko: { heading: '개인정보·지표 경계', body: '비공개 지식 데이터와 검증되지 않은 사용자·생산성 지표를 배제합니다.' }, en: { heading: 'Privacy and metric boundary', body: 'Exclude private knowledge data and unverified user or productivity metrics.' } } }
      ]
    })
  ];

  // Event dates retain the precision supported by the public record.
  var news = [
    {
  "id": "neuropilot-evaluation-review-2026",
  "eventDate": "2026-06-01",
  "datePrecision": "day",
  "evidence": {
    "path": "js/portfolio-data.js",
    "locator": "projects: rtms-navigation.blocks.clinical-product-boundary, 2026-06-01"
  },
  "links": [
    {
      "route": "projects/rtms-navigation/",
      "translations": {
        "ko": {
          "label": "NeuroPilot 사례"
        },
        "en": {
          "label": "NeuroPilot project"
        }
      }
    }
  ],
  "translations": {
    "ko": {
      "body": "NeuroPilot의 표적 비교·RMSE·CSV 평가 기능을 구현하고, 샘플 검토에서 확인한 기준 데이터 문제에 대해 정의 명확화와 재측정을 요청했습니다.",
      "post": "기준 좌표 로딩과 3D 마커 표시, 표적별 거리·전체 RMSE 계산, CSV 내보내기를 NeuroPilot에 구현했습니다.\n\n샘플을 검토하면서 해부학 영역 매핑과 기준 좌표 품질 문제를 확인했습니다. 타겟 정의와 프로토콜에 따른 재측정을 요청했으며, 평가 도구 구현을 최종 정확도 달성으로 해석하지 않습니다."
    },
    "en": {
      "body": "Implemented target comparison, RMSE, and CSV evaluation in NeuroPilot, then requested clearer definitions and remeasurement after reviewing reference-data issues.",
      "post": "Implemented reference-coordinate loading, 3D markers, per-target distances, overall RMSE, and CSV export in NeuroPilot.\n\nSample review exposed anatomical-region mapping and reference-coordinate quality issues. I requested target definitions and remeasurement under a protocol; completing the evaluation tool does not establish final accuracy."
    }
  }
},
    { id: 'shanghai-field-trip-2018', eventDate: '2018-07-04', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M216' },
      links: [],
      translations: { ko: { body: '대학특성화사업(CK-1) 해외 현장탐방으로 중국 상하이의 CiROS 2018 국제로봇전시회를 참관하고 GM·Volkswagen·Lenovo 현장을 탐방했습니다.', post: '대학특성화사업(CK-1) 해외 현장탐방으로 중국 상하이를 다녀왔습니다. CiROS 2018 중국 국제로봇전시회를 참관했고, GM·Volkswagen·Lenovo 현장을 탐방했습니다.\n\nLenovo에서는 실험복을 입고 현장을 둘러봤습니다. 학부 시절 로봇 전시와 기업 현장을 한 번의 탐방에서 함께 볼 수 있었던 기회였습니다.' }, en: { body: 'Joined the CK-1 overseas field trip to Shanghai: visited the CiROS 2018 China International Robot Show and toured GM, Volkswagen and Lenovo sites.', post: 'Through the CK-1 university specialisation programme I joined an overseas field trip to Shanghai. We visited the CiROS 2018 China International Robot Show and toured GM, Volkswagen and Lenovo sites.\n\nAt Lenovo we walked the site in lab coats. As an undergraduate, it was a chance to see a robot exhibition and industrial sites on a single trip.' } } },
    { id: 'club-mt-2018', eventDate: '2018-05-05', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M061' },
      links: [],
      translations: { ko: { body: '금오공대 발명동아리 거북선신화의 봄 MT에 참여했습니다.', post: '금오공대 발명동아리 거북선신화의 2018년 봄 MT에 참여했습니다. 손으로 쓴 팻말을 들고 길을 나섰고, 숙소 앞에서 동아리원들과 단체 사진을 남겼습니다.' }, en: { body: 'Spring club trip with the Kumoh invention club, Geobukseon Sinhwa.', post: 'I joined the 2018 spring trip of the Kumoh invention club, Geobukseon Sinhwa. We set off holding hand-written signs and took a group photo in front of the lodge.' } } },
    { id: 'invention-club-camp-2018', eventDate: '2018-08', datePrecision: 'month',
      evidence: { path: 'data/activity-media.json', locator: 'M101' },
      links: [],
      translations: { ko: { body: '2018 kit 하계 발명&창의 캠프 운영에 참여해 중고등학생 참가자들의 활동을 도왔습니다.', post: '2018 kit 하계 발명&창의 캠프 운영에 참여해 중고등학생 참가자들의 활동을 도왔습니다. 책상에 둘러앉아 진행한 조별 활동을 돕고, 체육관 레크리에이션 시간에도 함께했습니다.\n\n이듬해에는 동아리 임원으로 같은 캠프를 운영했습니다.' }, en: { body: 'Helped run the 2018 KIT summer invention and creativity camp for secondary-school participants.', post: 'I helped run the 2018 KIT summer invention and creativity camp for secondary-school participants, supporting the table-based group activities and joining the recreation time in the gymnasium.\n\nThe following year I ran the same camp as a club officer.' } } },
    { id: 'club-exhibition-2018', eventDate: '2018-10-11', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M056' },
      links: [],
      translations: { ko: { body: '거북선신화와 ECRC가 함께 연 교내 전시회에서 동아리 작품을 전시하고 부스를 운영했습니다.', post: '발명동아리 거북선신화와 ECRC가 함께 연 2018년 교내 전시회에서 동아리 작품을 전시하고 부스를 운영했습니다. 전시 테이블에 작품을 놓고, 부스에서 작품을 설명하며 하루를 보냈습니다.' }, en: { body: 'Exhibited club projects and staffed the booth at the joint on-campus exhibition of Geobukseon Sinhwa and ECRC.', post: 'At the 2018 joint on-campus exhibition of the invention club Geobukseon Sinhwa and ECRC, I exhibited club projects and staffed the booth, explaining the projects laid out on the exhibition table.' } } },
    { id: 'club-mt-2019', eventDate: '2019-05-04', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M062' },
      links: [],
      translations: { ko: { body: '발명동아리 거북선신화의 2019년 봄 MT에 참여했습니다.', post: '발명동아리 거북선신화의 2019년 봄 MT에 참여했습니다. 올해도 팻말을 들고 길을 나섰고, 저녁에는 숙소 야외 테이블에 모여 시간을 보냈습니다.' }, en: { body: 'Spring club trip 2019 with the invention club Geobukseon Sinhwa.', post: 'I joined the 2019 spring trip of the invention club Geobukseon Sinhwa. Once again we set off with signs, and in the evening we gathered at the outdoor tables of the lodge.' } } },
    { id: 'invention-club-camp-2019', eventDate: '2019-07-30', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M122' },
      links: [],
      translations: { ko: { body: '2019 kit 하계 발명&창의 캠프를 동아리 임원으로 운영했습니다.', post: '2019 kit 하계 발명&창의 캠프를 발명동아리 거북선신화 임원으로 운영했습니다. 전년에는 운영을 돕는 역할이었고, 이번에는 운영진으로 체육관 프로그램과 무대에 오른 조별 순서를 함께 꾸렸습니다.' }, en: { body: 'Ran the 2019 KIT summer invention and creativity camp as a club officer.', post: 'I ran the 2019 KIT summer invention and creativity camp as an officer of the invention club Geobukseon Sinhwa. The year before I had helped out; this time I was on the staff, running the gymnasium sessions and the team segments on stage.' } } },
    { id: 'tmu-summer-school-2019', eventDate: '2019-07', datePrecision: 'month',
      evidence: { path: 'data/activity-media.json', locator: 'M189' },
      links: [],
      translations: { ko: { body: '도쿄도립대학 TMU Japanese Summer School에 참가해 일본어 수업과 문화 프로그램을 수료했습니다.', post: '도쿄도립대학 TMU Japanese Summer School에 참가해 일본어 수업과 문화 프로그램을 수료했습니다. 서예 수업처럼 직접 해 보는 문화 수업도 있었고, 수료증을 받아 돌아왔습니다.\n\n이후 2021년에 JLPT N2를 취득했습니다.' }, en: { body: 'Attended the TMU Japanese Summer School at Tokyo Metropolitan University, completing language classes and cultural programmes.', post: 'I attended the TMU Japanese Summer School at Tokyo Metropolitan University and completed its language classes and cultural programme, including a hands-on calligraphy class, and came home with a completion certificate.\n\nI went on to pass JLPT N2 in 2021.' } } },
    { id: 'printing-contest-2019', eventDate: '2019-09-28', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M021' },
      links: [],
      translations: { ko: { body: '교내 3D 프린팅 경진대회에 참가했습니다.', post: '2019년 9월 교내 3D 프린팅 경진대회에 참가했습니다. 이듬해 4족 보행 로봇을 만들 때도 링크 부품을 3D 프린터로 뽑아 썼습니다.' }, en: { body: 'Took part in an on-campus 3D printing contest.', post: 'In September 2019 I took part in an on-campus 3D printing contest. The following year, 3D printing was also how I produced the linkage parts of my quadruped robot.' } } },
    { id: 'invention-club-general-meeting-2019', eventDate: '2019-10-06', datePrecision: 'day',
      evidence: { path: 'data/public-cv.json', locator: 'education[1].notes: 발명동아리 부회장 (2019)' },
      links: [{ route: 'cv/', translations: { ko: { label: '학력과 연구' }, en: { label: 'Education & research' } } }],
      translations: { ko: { body: '발명동아리 거북선신화 29대 정기총회에서 부회장으로 선출되었습니다.', post: '발명동아리 거북선신화 29대 정기총회에서 부회장으로 선출되었습니다. 강당에서 열린 총회에서 신임 임원들과 함께 무대 앞에 섰습니다.\n\n동아리 활동을 하며 특허 출원과 발명대회 수상을 여러 차례 경험했고, 동아리는 교육기부 우수동아리로 지정되었습니다.' }, en: { body: 'Elected vice-president of the invention club Geobukseon Sinhwa at its 29th general meeting.', post: 'I was elected vice-president of the invention club Geobukseon Sinhwa at its 29th general meeting, standing in front of the stage in the auditorium with the newly elected officers.\n\nThrough the club I filed several patent applications and won invention-contest awards, and the club was designated an outstanding education-donation club.' } } },
    { id: 'quadruped-build-start-2020', eventDate: '2020-04', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[1].notes: 5절 링크 기반 4족 보행 로봇 설계·제작 (2020.04 - 2021.01)' },
      links: [],
      translations: { ko: { body: '5절 링크 구조의 4족 보행 로봇 제작을 시작했습니다. 링크 설계와 3D 프린팅 부품부터 만들었습니다.', post: '5절 링크 구조의 4족 보행 로봇 제작을 시작했습니다. 종이에 다리 링크를 손으로 스케치하는 데서 출발해, 링크 부품을 3D 프린터로 뽑고 아두이노를 올린 첫 보행 시제품까지 만들었습니다.\n\n기구 설계, 기구학 모델링, 제어 구현을 직접 맡은 프로젝트로, 2021년 1월까지 이어졌습니다.' }, en: { body: 'Started building a four-legged walking robot with five-bar linkage legs, beginning with the linkage design and 3D-printed parts.', post: 'I started building a four-legged walking robot with five-bar linkage legs. It began with a hand sketch of the leg linkage on paper, then 3D-printed linkage parts, and led to a first walking prototype with an Arduino board.\n\nI owned the mechanism design, kinematic modelling and control implementation, and the project ran until January 2021.' } } },
    { id: 'unist-internship-2020', eventDate: '2020-07', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[1].notes: DGIST·UNIST 방학 학부연구프로그램 수료' },
      links: [{ route: 'cv/', translations: { ko: { label: '학력과 연구' }, en: { label: 'Education & research' } } }],
      translations: { ko: { body: 'UNIST 방학 학부연구 프로그램에서 인턴 연구를 했습니다.', post: '2020년 여름 UNIST 방학 학부연구 프로그램에서 인턴 연구를 하고 프로그램을 수료했습니다. DGIST 겨울방학 연구인턴과 함께, 학부 시절 두 번의 방학 연구 경험 중 하나입니다.' }, en: { body: 'Spent the summer as an undergraduate research intern at UNIST.', post: 'In summer 2020 I did undergraduate research as an intern in the UNIST vacation research programme and completed it. Together with a winter internship at DGIST, it was one of two vacation research placements during my undergraduate years.' } } },
    { id: 'dgist-first-visit-2020', eventDate: '2020-10-23', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M125' },
      links: [],
      translations: { ko: { body: 'DGIST 캠퍼스를 처음 방문했습니다.', post: '2020년 10월 DGIST 캠퍼스를 처음 방문했습니다. 정문 조형물과 캠퍼스, 로봇공학전공 건물 입구를 둘러봤습니다.\n\n이 방문 뒤 2021년 겨울방학에 로봇공학전공 모션컨트롤연구실에서 연구인턴을 했고, 같은 해 3월 DGIST 석사과정을 시작했습니다.' }, en: { body: 'First visit to the DGIST campus.', post: 'In October 2020 I visited the DGIST campus for the first time, looking around the main landmark sign, the campus and the entrance of the Robotics Engineering building.\n\nAfter this visit I did a winter research internship at the Motion Control Lab in Robotics Engineering, and started my M.S. at DGIST in March 2021.' } } },
    { id: 'motion-control-internship-2021', eventDate: '2021-02', datePrecision: 'month',
      evidence: { path: 'data/activity-media.json', locator: 'M001' },
      links: [],
      translations: { ko: { body: 'DGIST 로봇공학전공 모션컨트롤연구실에서 겨울방학 연구인턴을 수료했습니다.', post: 'DGIST 로봇공학전공 모션컨트롤연구실에서 겨울방학 연구인턴을 마치고 수료증을 받았습니다. 한 달 뒤인 2021년 3월, DGIST 로봇및기계전자공학 석사과정을 시작했습니다.' }, en: { body: 'Completed a winter research internship at the Motion Control Lab, Department of Robotics Engineering, DGIST.', post: 'I completed a winter research internship at the Motion Control Lab, Department of Robotics Engineering, DGIST, and received the certificate. A month later, in March 2021, I started the M.S. programme in Robotics and Mechatronics Engineering at DGIST.' } } },
    { id: 'ar-measure-prototype-2021', eventDate: '2021-05', datePrecision: 'month',
      evidence: { path: 'data/activity-media.json', locator: 'M166' },
      links: [],
      translations: { ko: { body: '스마트폰에서 Vuforia 마커를 인식해 두 마커 사이 거리와 각도를 재는 AR 측정 프로토타입을 만들고 캘리퍼스 측정값과 비교했습니다.', post: '스마트폰에서 Vuforia 마커를 인식해 두 마커 사이의 거리와 각도를 재는 AR 측정 프로토타입을 만들었습니다. 삼각대와 마커로 실험 공간을 꾸리고, 같은 두 마커 사이를 캘리퍼스로 재서 앱의 측정값과 비교했습니다.\n\n카메라가 인식한 마커 위치를 실측값과 직접 대조해 본 초기 실험이었습니다.' }, en: { body: 'Built a smartphone AR prototype that recognises Vuforia markers to measure the distance and angle between two markers, checked against caliper readings.', post: 'I built a smartphone AR prototype that recognises Vuforia markers and measures the distance and angle between two of them. I set up an experiment space with tripods and markers, and measured the same pair of markers with a caliper to compare against the app.\n\nIt was an early experiment in checking camera-recognised marker positions directly against physical measurements.' } } },
    { id: 'science-expo-booth-2021', eventDate: '2021-12-23', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M007' },
      links: [],
      translations: { ko: { body: '2021 대한민국과학기술대전에서 연구실 부스를 운영하며 AR·VR 수술 내비게이션 연구를 소개했습니다.', post: '2021 대한민국과학기술대전에서 연구실 부스를 운영하며 AR·VR 수술 내비게이션 연구를 소개했습니다. 포스터와 장비, 모형을 놓은 부스에서 연구를 설명했고, 석사과정 첫 해를 마무리하는 연말의 일이었습니다.' }, en: { body: 'Staffed the lab booth at the 2021 Korea Science and Technology Exhibition, presenting AR and VR surgical-navigation research.', post: 'I staffed the lab booth at the 2021 Korea Science and Technology Exhibition, presenting AR and VR surgical-navigation research. At a booth set with posters, equipment and models, I explained the work at the end of my first year in the M.S. programme.' } } },
    { id: 'mini-md-workshop-2022', eventDate: '2022-06-04', datePrecision: 'day',
      evidence: { path: 'data/activity-media.json', locator: 'M128' },
      links: [],
      translations: { ko: { body: '대한의료로봇학회 제10차 Mini-MD 워크숍에 참가했습니다.', post: '대한의료로봇학회 제10차 Mini-MD 워크숍에 참가했습니다. 같은 해 11월에는 이 학회의 제13차 학술대회에서 가상 턱뼈 모델 재구성 연구를 제1저자로 구두 발표했습니다.' }, en: { body: 'Attended the 10th Mini-MD workshop of the Korean Society of Medical Robotics.', post: 'I attended the 10th Mini-MD workshop of the Korean Society of Medical Robotics. In November that year I gave an oral presentation, as first author, on virtual jawbone model reconstruction at the society\'s 13th conference.' } } },
    { id: 'bus-info-v0-6-0', eventDate: '2026-07-17', datePrecision: 'day',
      evidence: { path: 'data/news-software-sources.json', locator: 'rafaam11/public-transportation-info v0.6.0', dateSource: 'https://github.com/rafaam11/public-transportation-info/releases/tag/v0.6.0' },
      links: [{ href: 'https://github.com/rafaam11/public-transportation-info/releases/tag/v0.6.0', translations: { ko: { label: '릴리스' }, en: { label: 'Release' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: '직접 필요한 대중교통 정보를 다루는 대구 버스 정보 앱 v0.6.0을 공개했습니다.', post: '직접 필요한 대중교통 정보를 다루는 대구 버스 정보 앱 v0.6.0을 공개했습니다. 개인 소프트웨어 프로젝트로, 문제 정의와 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 맡고 AI는 구현을 증폭하는 도구로 썼습니다.\n\n직접 겪은 불편을 테스트와 릴리스가 있는 도구로 바꾸는 AI Build Lab 작업 중 하나입니다.' }, en: { body: 'Released v0.6.0 of the Daegu bus-information app, a personal software project for public-transport information.', post: 'I released v0.6.0 of a Daegu bus-information app, a personal project built around public-transport information I need myself. I owned the problem framing, requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nIt is one of my AI Build Lab projects that turn a friction I face into a tool with tests and releases.' } } },
    { id: 'view-anything-v0-1-0', eventDate: '2026-10-26', datePrecision: 'day',
      evidence: { path: 'data/news-software-sources.json', locator: 'rafaam11/view-anything v0.1.0', dateSource: 'https://github.com/rafaam11/view-anything/releases/tag/v0.1.0' },
      links: [{ href: 'https://github.com/rafaam11/view-anything/releases/tag/v0.1.0', translations: { ko: { label: '릴리스' }, en: { label: 'Release' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: 'view-anything의 첫 릴리스 v0.1.0을 공개했습니다. 탐색기에서 더블클릭으로 바로 여는 가벼운 Markdown 뷰어로 시작했습니다.', post: '탐색기에서 .md 파일을 더블클릭하면 바로 열리는 Markdown 뷰어 view-anything의 첫 릴리스 v0.1.0을 Windows·Linux용으로 공개했습니다. Tauri 2로 만들었고, 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 텍스트·PDF·이미지·데이터 파일과 STEP·STL 같은 3D 모델, PCD·LAS 포인트클라우드까지 여는 뷰어로 넓히고, 두 점군을 강체 ICP로 정합하며 대응률과 RMSE를 표시하도록 발전시켰습니다.' }, en: { body: 'Published the first release of view-anything, v0.1.0: a lightweight Markdown viewer that opens with a double-click in the file explorer.', post: 'I published view-anything v0.1.0 for Windows and Linux, the first release of a lightweight Markdown viewer that opens .md files straight from a double-click in the file explorer. It is built with Tauri 2; I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions widened it to text, PDF, image and data files, 3D models such as STEP and STL, and PCD or LAS point clouds, and added rigid ICP registration between two point clouds with the correspondence rate and RMSE displayed.' } } },
    { id: 'multi-cli-work-v1-0-0', eventDate: '2026-07-12', datePrecision: 'day',
      evidence: { path: 'data/news-software-sources.json', locator: 'rafaam11/multi-cli-work v1.0.0', dateSource: 'https://github.com/rafaam11/multi-cli-work/releases/tag/v1.0.0' },
      links: [{ href: 'https://github.com/rafaam11/multi-cli-work/releases/tag/v1.0.0', translations: { ko: { label: '릴리스' }, en: { label: 'Release' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: 'multi-cli-work v1.0.0의 첫 Windows 설치형 릴리스를 공개했습니다. CLI 세션을 프로젝트별로 묶어 다루는 데스크톱 앱입니다.', post: 'CLI 세션을 프로젝트별로 묶어 다루는 데스크톱 앱 multi-cli-work의 첫 Windows 설치형 릴리스 v1.0.0을 공개했습니다. 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 한 프로젝트 화면에서 PowerShell·Claude Code·Codex 같은 세션을 열고 git 상태와 워크트리를 함께 보도록 발전시켰습니다.' }, en: { body: 'Published the first installable Windows release of multi-cli-work, v1.0.0: a desktop application for grouping CLI sessions by project.', post: 'I published multi-cli-work v1.0.0, the first installable Windows release of a desktop app for grouping CLI sessions by project. I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions let me open sessions such as PowerShell, Claude Code and Codex from one project screen, alongside its git status and worktrees.' } } },
    { id: 'harness-manager-v0-2-0', eventDate: '2026-06-19', datePrecision: 'day',
      evidence: { path: 'data/news-software-sources.json', locator: 'rafaam11/harness-manager v0.2.0', dateSource: 'https://github.com/rafaam11/harness-manager/releases/tag/v0.2.0' },
      links: [{ href: 'https://github.com/rafaam11/harness-manager/releases/tag/v0.2.0', translations: { ko: { label: '릴리스' }, en: { label: 'Release' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: 'harness-manager의 첫 Windows 설치형 릴리스 v0.2.0을 공개했습니다. Claude Code의 작업 흔적과 스킬·MCP·플러그인 설정을 한 화면에서 살피는 데스크톱 앱입니다.', post: 'Claude Code의 최근 프로젝트·계획·세션 흔적을 모아 보고 스킬·에이전트·MCP·플러그인 목록과 설정을 다루는 데스크톱 앱 harness-manager의 첫 Windows 설치형 릴리스 v0.2.0을 공개했습니다. 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 Claude Code와 Codex의 전역 환경을 함께 구성·검증하도록 넓혀, 공통 스킬·지침과 CLI별 설정을 검토한 뒤 적용하고 비공개 GitHub 저장소로 동기화하며 변경 기록에서 복원하도록 발전시켰습니다.' }, en: { body: 'Published the first installable Windows release of harness-manager, v0.2.0: a desktop app for reviewing Claude Code work history and its skill, MCP, and plugin settings in one place.', post: 'I published harness-manager v0.2.0, the first installable Windows release of a desktop app that gathers recent Claude Code projects, plans and sessions and lists skills, agents, MCP servers and plugins with their settings. I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions widened it to configure and verify Claude Code and Codex global environments together: shared skills, instructions and per-CLI settings are reviewed before they are applied, synced through a private GitHub repository, and restorable from the change history.' } } },
    { id: 'surface-guidance-research-2026', eventDate: '2026-06', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'experience[0].areas[0]: surface-guided respiratory tracking, 2026.06' },
      links: [{ route: 'projects/respiratory-surface-guidance/', translations: { ko: { label: '표면유도 호흡추적 연구' }, en: { label: 'Surface-guided respiratory tracking' } } }],
      translations: { ko: { body: '방사선치료용 3차원 표면유도 호흡추적 연구(1차년도 센서·알고리즘 검증)를 시작했습니다.', post: '방사선치료용 3차원 표면유도 호흡추적 연구(1차년도 센서·알고리즘 검증)를 시작했습니다. KERI 주관 K-LINAC 과제에서 디지트랙이 맡은 광학 파트로, 저는 1차년도 센서·알고리즘 검증을 맡았고 이 단계는 완료했습니다.\n\n먼저 검증 도구 DtDepthScan을 만들고, 실리콘 인체 팬텀을 0.5~3.0 m 다섯 거리에서 상용 3D 센서 5종으로 총 55회 측정했습니다. 임상 성능이 아니라 센서 선택의 근거를 직접 만든 단계였습니다.' }, en: { body: 'Started surface-guided respiratory tracking research for radiotherapy (first-year sensor and algorithm validation).', post: 'I started 3D surface-guided respiratory tracking research for radiotherapy (first-year sensor and algorithm validation): DIGITRACK\'s optical part of the KERI-led K-LINAC programme, where I owned the first-year sensor and algorithm validation; that stage is complete.\n\nI first built a validation tool, DtDepthScan, then measured a silicone body phantom at five distances from 0.5 to 3.0 m with five commercial 3D sensors, 55 runs in total. That stage built the evidence for sensor choice; it makes no claim about clinical performance.' } } },
    { id: 'omfs-vr-poster-2026', eventDate: '2026-04-03', datePrecision: 'day',
      evidence: { path: 'data/public-cv.json', locator: 'publications: OMFS VR Consultation App', dateSource: 'https://kasne.or.kr/board/contents/article/274393', dateSourceNote: 'Society conference announcement reproduced by the Korean Academic Society of Nursing Education: 2026-04-03.' },
      links: [{ route: 'projects/life-careverse/', translations: { ko: { label: 'OMFS VR 연구' }, en: { label: 'OMFS VR project' } } }],
      translations: { ko: { body: 'OMFS VR 상담 플랫폼 연구가 2026 의료메타버스학회 춘계 학술대회 포스터로 발표되었습니다. 공동저자로 참여했습니다.', post: 'OMFS VR 상담 플랫폼 연구가 2026 의료메타버스학회 춘계 학술대회에서 포스터로 발표되었고, 저는 공동저자로 참여했습니다. 의료진과 환자가 같은 VR 상담실에서 하나의 3D 악골 모델과 수술계획을 보는 앱으로, 저는 Unity 클라이언트 전체를 맡았습니다.\n\n환자 데모와 설문조사는 연구팀이 함께 진행하고 있습니다.' }, en: { body: 'The OMFS VR consultation-platform study was presented as a poster at the 2026 Spring Conference of the Korean Society of Medical Metaverse. I contributed as a co-author.', post: 'The OMFS VR consultation-platform study was presented as a poster at the 2026 Spring Conference of the Korean Society of Medical Metaverse, with me as a co-author. In the app, clinicians and a patient view one 3D jaw model and surgical plan in the same VR consultation room; I built the entire Unity client.\n\nThe patient demonstration and survey are still under way as research-team work.' } } },
    { id: 'digital-occlusion-redesign-2026', eventDate: '2026-03', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'digital-occlusion-workflow: period' },
      links: [{ route: 'projects/digital-occlusion-workflow/', translations: { ko: { label: '디지털 교합 워크플로우' }, en: { label: 'Digital occlusion workflow' } } }],
      translations: { ko: { body: '삼성서울병원 연구진과 디지털 교합 애플리케이션의 구조와 워크플로우 재설계를 시작했습니다. 특징점·교합·평가를 한 앱으로 연결하며 연구진 검증을 진행하고 있습니다.', post: '삼성서울병원 연구진과 디지털 교합 애플리케이션의 구조와 워크플로우 재설계를 시작했습니다. 분리돼 있던 특징점·교합·평가 기능을 한 앱으로 잇는 작업으로, 저는 기술 리드이자 메인 개발자로 Custom App 아키텍처와 end-to-end UI/UX, 엔진 통합, 평가·내보내기를 맡고 있습니다.\n\n지금은 연구진이 개발 빌드를 직접 써 보며 검증하는 단계입니다.' }, en: { body: 'Began redesigning the digital-occlusion application architecture and workflow with Samsung Medical Center researchers, connecting landmarks, occlusion, and evaluation in one application. Researcher validation is ongoing.', post: 'I began redesigning the digital-occlusion application architecture and workflow with Samsung Medical Center researchers, connecting previously separate landmark, occlusion and evaluation functions in one application. As technical lead and primary developer I own the Custom App architecture, end-to-end UI/UX, engine integration, and evaluation and export.\n\nResearchers are now validating it by using development builds directly.' } } },
    { id: 'dotori-development-start-2025', eventDate: '2025-11', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'projects: unmanned-forklift.period, 2025.11 - present' },
      links: [{ route: 'projects/unmanned-forklift/', translations: { ko: { label: 'DOTORI 무인지게차' }, en: { label: 'DOTORI autonomous forklift' } } }],
      translations: { ko: { body: 'DOTORI 무인지게차의 비전·센서 통합과 안전 정책 소프트웨어 개발을 시작했습니다. ToF–RGB 비전, 비전 서보잉 액션, LiDAR 센서 통합, 안전 관리자 초기 설계와 Zenoh 연동을 담당합니다.', post: 'DOTORI 무인지게차의 비전·센서 통합과 안전 정책 소프트웨어 개발을 시작했습니다. Jetson 기반 ToF–RGB 비전(2단계 캘리브레이션, SAM3 분할, 트럭 적재 추적)과 비전 서보잉·로딩 액션, LiDAR 센서 통합 서비스, 안전 관리자의 설계와 초기 구현, Zenoh 기반 사내 미들웨어 연동을 담당합니다.\n\n수술 내비게이션에서 다뤄 온 좌표 정합을 로봇 센서와 안전 판단으로 넓히는 일입니다. 측위와 차량 제어는 팀원이 맡고, 시스템 통합과 현장 검증은 팀과 함께 수행합니다.' }, en: { body: 'Began developing vision, sensor-integration, and safety-policy software for the DOTORI autonomous forklift, owning ToF–RGB vision, vision-servoing actions, LiDAR sensor integration, the initial safety-manager design, and Zenoh integration.', post: 'I began developing vision, sensor-integration, and safety-policy software for the DOTORI autonomous forklift: Jetson-based ToF–RGB vision (two-stage calibration, SAM3 segmentation, truck-load tracking), vision-servoing and loading actions, a LiDAR sensor-integration service, the design and initial implementation of the safety manager, and integration with the Zenoh-based in-house middleware.\n\nIt extends the coordinate registration I had worked on in surgical navigation to robot sensors and safety decisions. Localisation and vehicle control are owned by team members, and system integration and field validation are carried out with the team.' } } },
    { id: 'server-client-study-public-2025', eventDate: '2025-04-26', datePrecision: 'day',
      evidence: { path: 'data/news-repository-sources.json', locator: 'rafaam11/server-client-study', dateSource: 'https://github.com/rafaam11/server-client-study' },
      links: [{ href: 'https://github.com/rafaam11/server-client-study', translations: { ko: { label: '공개 저장소' }, en: { label: 'Public repository' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: '서버·클라이언트 구조를 학습하고 기록하는 공개 저장소를 만들었습니다.', post: '서버·클라이언트 구조를 공부하며 정리한 내용을 공개 저장소로 만들었습니다. 배운 것을 코드와 기록으로 남겨 두는 개인 학습 저장소입니다.' }, en: { body: 'Published a repository documenting server-client architecture study.', post: 'I published a repository documenting my study of server-client architecture, a personal place to keep what I learned as code and notes.' } } },
    { id: 'lightglue-experiment-public-2025', eventDate: '2025-04-14', datePrecision: 'day',
      evidence: { path: 'data/news-repository-sources.json', locator: 'rafaam11/FeatureMatch_LightGlue', dateSource: 'https://github.com/rafaam11/FeatureMatch_LightGlue' },
      links: [{ href: 'https://github.com/rafaam11/FeatureMatch_LightGlue', translations: { ko: { label: '공개 저장소' }, en: { label: 'Public repository' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: 'LightGlue를 활용한 특징점 매칭 실험 코드를 공개 저장소로 정리했습니다.', post: 'LightGlue를 활용한 특징점 매칭 실험 코드를 공개 저장소로 정리했습니다. 컴퓨터비전 기법을 직접 돌려 보고 코드로 남겨 두는 개인 실험입니다.' }, en: { body: 'Published a repository for feature-matching experiments with LightGlue.', post: 'I published a repository for feature-matching experiments with LightGlue, a personal experiment in running a computer-vision method myself and keeping the code.' } } },
    { id: 'samurai-yolo-experiment-public-2025', eventDate: '2025-04-14', datePrecision: 'day',
      evidence: { path: 'data/news-repository-sources.json', locator: 'rafaam11/samurai_test', dateSource: 'https://github.com/rafaam11/samurai_test' },
      links: [{ href: 'https://github.com/rafaam11/samurai_test', translations: { ko: { label: '공개 저장소' }, en: { label: 'Public repository' } } }, { route: 'projects/ai-build-lab/', translations: { ko: { label: 'AI Build Lab' }, en: { label: 'AI Build Lab' } } }],
      translations: { ko: { body: 'SAMURAI와 YOLOv11을 활용한 객체 추적 실험 저장소를 공개했습니다.', post: 'SAMURAI와 YOLOv11을 활용한 객체 추적 실험 저장소를 공개했습니다. 같은 날 LightGlue 특징점 매칭 실험도 공개 저장소로 함께 정리했습니다.' }, en: { body: 'Published a repository for object-tracking experiments with SAMURAI and YOLOv11.', post: 'I published a repository for object-tracking experiments with SAMURAI and YOLOv11. The same day I also published my LightGlue feature-matching experiments.' } } },
    { id: 'tracking-patent-applications-2024', eventDate: '2024-12', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[0:2].filed: 2024.12' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허 목록' }, en: { label: 'Patent list' } } }],
      translations: { ko: { body: '수술도구의 실시간 3차원 위치추적을 위한 좌표계 정합 방법과 위치 추적 장치·방법에 관한 특허 2건이 출원되었습니다.', post: '수술도구의 실시간 3차원 위치추적을 위한 좌표계 정합 방법, 그리고 위치 추적 장치 및 방법에 관한 특허 2건이 출원되었습니다. 디지트랙에서 광학식 3차원 위치추적과 좌표계 변환을 다루며 참여한 업무 특허입니다.\n\n두 건 모두 수술 내비게이션에서 다뤄 온 추적·정합 문제와 맞닿아 있습니다.' }, en: { body: 'Two patent applications were filed: coordinate-frame registration for real-time 3D tracking of surgical instruments, and a position-tracking device and method.', post: 'Two patent applications were filed: a coordinate-frame registration method for real-time 3D tracking of surgical instruments, and a position-tracking device and method. Both are work patents from my time at DIGITRACK on optical 3D tracking and coordinate transformation.\n\nBoth touch the tracking and registration problems I work on in surgical navigation.' } } },
    { id: 'stereo-camera-patent-application-2024', eventDate: '2024-09', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[2].filed: 2024.09' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허 목록' }, en: { label: 'Patent list' } } }],
      translations: { ko: { body: '2축 회전 방식의 스테레오 카메라 구동 장치 및 방법에 관한 특허가 출원되었습니다.', post: '2축 회전 방식의 스테레오 카메라 구동 장치 및 방법에 관한 특허가 출원되었습니다. 디지트랙에서 광학식 3차원 위치추적을 다루며 참여한 업무 특허입니다.' }, en: { body: 'A patent application was filed for a two-axis rotating stereo-camera actuation device and method.', post: 'A patent application was filed for a two-axis rotating stereo-camera actuation device and method, a work patent from my time at DIGITRACK on optical 3D tracking.' } } },
    { id: 'rtms-navigation-development-2024', eventDate: '2024-07', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'projects: rtms-navigation.period, 2024.07' },
      links: [{ route: 'projects/rtms-navigation/', translations: { ko: { label: 'NeuroPilot 사례' }, en: { label: 'NeuroPilot project' } } }],
      translations: { ko: { body: 'rTMS 내비게이션 과제에 참여해 인수인계·평가 준비를 맡았고, 이후 NeuroPilot의 코일 위치·자세 가시화와 시스템 통합 개발로 이어졌습니다.', post: '2024년 7월 rTMS 내비게이션 과제에 참여해 인수인계, 보고서와 시험평가 준비를 맡았습니다. 이 참여 시점과 NeuroPilot 저장소의 본격 구현 기록이 시작되는 2025년 7월은 구분합니다.\n\n이후 3D Slicer 화면 흐름, 랜드마크·ICP 정합, 트래커·태블릿·로봇 연동과 라이선스 구조의 주 개발을 맡았습니다. 고객 제공 AI 모델은 통합했으며 모델 자체의 학습·개발은 제 역할과 구분합니다.' }, en: { body: 'Joined the rTMS navigation programme, handling handover and evaluation preparation before later developing coil-pose visualization and system integration in NeuroPilot.', post: 'I joined the rTMS navigation programme in July 2024, handling handover, reporting, and evaluation preparation. This participation date is distinct from July 2025, when the main implementation record in the NeuroPilot repository begins.\n\nI later led the 3D Slicer workflow, landmark and ICP registration, tracker/tablet/robot interfaces, and licensing structure. I integrated customer-provided AI models; training and developing those models were separate responsibilities.' } } },
    { id: 'mandibular-paper-2024', eventDate: '2024-02-08', datePrecision: 'day',
      evidence: { path: 'data/public-cv.json', locator: 'publications: A Proof of Concept', dateSource: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11574221/', dateSourceNote: 'Journal record: 2024 Feb 8;37(3):1151–1159.' },
      links: [{ href: 'https://link.springer.com/article/10.1007/s10278-024-01014-z', translations: { ko: { label: '논문' }, en: { label: 'Paper' } } }, { route: 'projects/mandibular-fracture/', translations: { ko: { label: '연구 사례' }, en: { label: 'Research project' } } }],
      translations: { ko: { body: '치아 교합 기반 하악골 골절 정복 최적화 연구가 Journal of Imaging Informatics in Medicine에 게재되었습니다. 공동 제1저자로 참여했습니다.', post: '치아 교합 기반 하악골 골절 정복 최적화 연구가 Journal of Imaging Informatics in Medicine(SCIE, Q1)에 게재되었습니다. 저는 공동 제1저자로 참여했습니다.\n\n교합 관계를 재현 가능한 정복 표적으로 정의하고, 특징 설계와 최적화, 시뮬레이터, 실험·분석, 논문으로 이어지는 연구 파이프라인을 공동으로 리드했습니다. DGIST 석사 연구가 동료심사 논문으로 정리된 결과입니다.' }, en: { body: 'Our study of dental-occlusion-based mandibular fracture reduction was published in the Journal of Imaging Informatics in Medicine. I contributed as a joint first author.', post: 'Our study of dental-occlusion-based mandibular fracture reduction was published in the Journal of Imaging Informatics in Medicine (SCIE, Q1), with me as a joint first author.\n\nWe defined occlusion as a reproducible reduction target, and I co-led the research pipeline from feature design and optimisation through the simulator, experiments and analysis to the paper. It brought my DGIST master\'s research to a peer-reviewed publication.' } } },
    { id: 'haptic-occlusion-poster-award-2024', eventDate: '2024', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'publications[2] and awards[0]: 2024 haptic occlusion poster and Best Poster Award' },
      links: [{ route: 'cv/', translations: { ko: { label: '논문·학회 발표와 수상' }, en: { label: 'Publications, presentations & awards' } } }],
      translations: { ko: { body: '햅틱 장치를 활용한 양악수술 최종 교합 설정 연구가 의료메타버스학회 춘계 학술대회 포스터로 발표되어 우수포스터상을 받았습니다. 공동저자로 참여했습니다.', post: '햅틱 장치를 활용한 양악수술 최종 교합 설정 연구가 2024 의료메타버스학회 춘계 학술대회에서 포스터로 발표되어 우수포스터상을 받았습니다. 저는 공동저자로 참여했습니다.\n\n수상은 연구팀의 결과이며, 이 주제는 이후 디지털 교합 워크플로우 작업과 같은 흐름에 있습니다.' }, en: { body: 'The study on setting final dental occlusion with a haptic device was presented as a poster at the Korean Society of Medical Metaverse Spring Conference and received a Best Poster Award. I contributed as a co-author.', post: 'The study on setting final dental occlusion with a haptic device in orthognathic surgery was presented as a poster at the 2024 Spring Conference of the Korean Society of Medical Metaverse and received a Best Poster Award. I contributed as a co-author.\n\nThe award belongs to the research team, and the topic sits in the same line of work as my later digital-occlusion workflow.' } } },
    { id: 'smcnavi-development-2023', eventDate: '2023-07', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'projects: surgical-navigation.period, 2023.07' },
      links: [{ route: 'projects/surgical-navigation/', translations: { ko: { label: 'SMCNavi 연구' }, en: { label: 'SMCNavi project' } } }],
      translations: { ko: { body: 'SMCNavi 수술내비게이션 소프트웨어 개발을 시작했습니다. 의료영상·광학 추적·HoloLens를 연결하는 연구 프로토타입을 다룹니다.', post: 'SMCNavi 수술내비게이션 소프트웨어 개발을 시작했습니다. 디지트랙이 삼성서울병원과 연구 협력으로 개발하는 3D Slicer 기반 연구 프로토타입으로, 의료영상·광학 추적·HoloLens를 연결합니다.\n\n저는 전체 소프트웨어 아키텍처와 정합·캘리브레이션·HoloLens 통합의 주 구현을 맡았고, 임상 워크플로와 수용 기준은 병원 연구팀과 함께 검토했습니다.' }, en: { body: 'Began developing SMCNavi surgical-navigation software, working on a research prototype connecting medical images, optical tracking, and HoloLens.', post: 'I began developing SMCNavi, surgical-navigation software built by DIGITRACK in research collaboration with Samsung Medical Center: a 3D Slicer-based research prototype connecting medical images, optical tracking and HoloLens.\n\nI owned the overall software architecture and the main implementation of registration, calibration and HoloLens integration, while clinical workflow and acceptance criteria were reviewed together with the hospital research team.' } } },
    { id: 'omfs-vr-development-2023', eventDate: '2023-07', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'projects: life-careverse.period, 2023.07' },
      links: [{ route: 'projects/life-careverse/', translations: { ko: { label: 'OMFS VR 연구' }, en: { label: 'OMFS VR project' } } }],
      translations: { ko: { body: '의사와 환자가 하나의 VR 상담 공간에서 3D 턱뼈 모델과 수술계획을 함께 보는 OMFS VR 애플리케이션 개발을 시작했습니다.', post: '의사와 환자가 하나의 VR 상담 공간에서 3D 턱뼈 모델과 수술계획을 함께 보는 OMFS VR 애플리케이션 개발을 시작했습니다. 저는 Unity 클라이언트 전체를 맡아 3인 세션의 역할 배정, 모델 자세·분절 상태 동기화, 음성 채팅, DICOM 볼륨 로딩을 구현했습니다.\n\n이후 특정 제조사 SDK 의존을 걷어내고 OpenXR 기반으로 옮겨 Meta Quest 3와 Galaxy XR에서 동작하게 했습니다.' }, en: { body: 'Began developing the OMFS VR application, where clinicians and a patient share a 3D jaw model and surgical plan in one virtual consultation room.', post: 'I began developing the OMFS VR application, where clinicians and a patient share a 3D jaw model and surgical plan in one virtual consultation room. I built the entire Unity client: role assignment for three-person sessions, model pose and segment synchronisation, voice chat and DICOM volume loading.\n\nLater I moved it off a single vendor SDK onto OpenXR so that it runs on Meta Quest 3 and Galaxy XR.' } } },
    { id: 'digitrack-researcher-2023', eventDate: '2023-02', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'experience[0].period: 2023.02 - Present' },
      links: [{ route: 'cv/', translations: { ko: { label: '경력' }, en: { label: 'Experience' } } }, { route: 'projects/skadi-tracking-software/', translations: { ko: { label: 'SKADI 소프트웨어' }, en: { label: 'SKADI software' } } }],
      translations: { ko: { body: '디지트랙에 소프트웨어 개발 연구원으로 합류했습니다. 의료영상·수술내비게이션과 3차원 위치추적 소프트웨어를 개발합니다.', post: '디지트랙에 소프트웨어 개발 연구원으로 합류했습니다. DGIST 연구실 기술을 기반으로 창업한 광학식 3차원 위치추적·수술내비게이션 기업에서 의료영상, 수술내비게이션, 3차원 위치추적 소프트웨어를 개발합니다.\n\n자체 광학 추적장치 SKADI의 API·Viewer 개발과 유지보수를 맡고 있고, 2023년부터 삼성서울병원 구강악안면외과와 격주 임상 미팅을 이어 오며 공동 R&D를 수행하고 있습니다.' }, en: { body: 'Joined DIGITRACK as a researcher in software development, working on medical imaging, surgical navigation, and 3D tracking software.', post: 'I joined DIGITRACK as a researcher in software development. At this DGIST spin-off in optical 3D tracking and surgical navigation, I develop medical imaging, surgical navigation and 3D tracking software.\n\nI develop and maintain the API and Viewer of SKADI, the in-house optical tracker, and since 2023 I have carried out collaborative R&D with the oral and maxillofacial surgery department of Samsung Medical Center through biweekly clinical meetings.' } } },
    { id: 'dgist-masters-degree-2023', eventDate: '2023-02', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[0].period and thesis: 2021.03 - 2023.02' },
      links: [{ route: 'cv/', translations: { ko: { label: '학력' }, en: { label: 'Education' } } }, { route: 'projects/mandibular-fracture/', translations: { ko: { label: '학위 연구' }, en: { label: 'Thesis research' } } }],
      translations: { ko: { body: 'DGIST에서 로봇및기계전자공학 석사학위를 취득했습니다. 치아 교합 기반 하악골 골절 정복 계획 최적화를 연구했습니다.', post: 'DGIST에서 로봇및기계전자공학 석사학위를 취득했습니다. 학위논문은 치아 교합을 기반으로 하악골 골절 정복 계획을 최적화하는 연구였습니다.\n\n수술로봇및증강현실연구실 수술내비게이션팀에서 2년간 컴퓨터 보조 수술과 정합을 연구했고, 같은 달 디지트랙에 합류해 수술내비게이션 소프트웨어 개발로 이어 갔습니다.' }, en: { body: 'Completed my M.S. in Robotics and Mechatronics Engineering at DGIST, researching dental-occlusion-based virtual reduction planning for mandibular fracture surgery.', post: 'I completed my M.S. in Robotics and Mechatronics Engineering at DGIST. My thesis optimised virtual reduction planning for mandibular fracture surgery based on dental occlusion.\n\nI spent two years researching computer-assisted surgery and registration with the surgical-navigation team of the Surgical Robotics and Augmented Reality Laboratory, and the same month I joined DIGITRACK to continue in surgical-navigation software.' } } },
    { id: 'mandibular-conference-award-2023', eventDate: '2023', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'publications[3] and awards[1]: 14th Korean Society of Medical Robotics conference' },
      links: [{ route: 'projects/mandibular-fracture/', translations: { ko: { label: '하악골 골절 연구' }, en: { label: 'Mandibular fracture research' } } }],
      translations: { ko: { body: '치아 교합 기반 턱뼈 모델 최적화 연구가 제14회 대한의료로봇학회 학술대회에서 구두 발표되어 우수논문상을 받았습니다. 공동저자로 참여했습니다.', post: '치아 교합 기반 턱뼈 모델 최적화 연구가 제14회 대한의료로봇학회 학술대회에서 구두 발표되어 우수논문상을 받았습니다. 저는 공동저자로 참여했습니다.\n\n2021년 말부터 이어 온 하악골 골절 정복 연구의 결과로, 수상은 공동 연구팀의 성과입니다. 이 연구는 이듬해 학술지 논문으로 이어졌습니다.' }, en: { body: 'The occlusion-based jawbone model optimisation study was presented orally at the 14th Conference of the Korean Society of Medical Robotics and received a Best Paper Award. I contributed as a co-author.', post: 'The occlusion-based jawbone model optimisation study was presented orally at the 14th Conference of the Korean Society of Medical Robotics and received a Best Paper Award. I contributed as a co-author.\n\nIt came out of the mandibular fracture reduction research I had been part of since late 2021, and the award belongs to the joint research team. The work led to a journal article the following year.' } } },
    { id: 'accas-occlusion-paper-2022', eventDate: '2022', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'publications[4]: Dental Occlusion Model Using Arch Line, ACCAS 2022' },
      links: [{ route: 'projects/mandibular-fracture/', translations: { ko: { label: '하악골 골절 연구' }, en: { label: 'Mandibular fracture research' } } }],
      translations: { ko: { body: '치열궁을 이용한 하악골 골절 수술용 치아 교합 모델 연구가 ACCAS 2022 학회 논문으로 발표되었습니다. 제1저자로 참여했습니다.', post: '치열궁을 이용한 하악골 골절 수술용 치아 교합 모델 연구(Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery)를 ACCAS 2022 국제학회 논문으로 발표했습니다. 제1저자로 참여했습니다.\n\n치열궁 곡선을 이용해 치아 교합을 모델링한 연구로, 석사과정에서 진행한 하악골 골절 정복 연구의 국제학회 발표였습니다.' }, en: { body: 'Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery was presented as a conference paper at ACCAS 2022. I contributed as first author.', post: 'I presented Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery as an international conference paper at ACCAS 2022, as first author.\n\nThe work models dental occlusion using the dental arch curve, and it was the international-conference presentation of the mandibular fracture reduction research from my M.S. programme.' } } },
    { id: 'virtual-jawbone-presentation-2022', eventDate: '2022-11-25', datePrecision: 'day',
      evidence: { path: 'data/public-cv.json', locator: 'publications[5]: 13th Korean Society of Medical Robotics conference', dateSource: 'data/activity-media.json M137 photo EXIF 2022-11-25' },
      links: [{ route: 'projects/mandibular-fracture/', translations: { ko: { label: '하악골 골절 연구' }, en: { label: 'Mandibular fracture research' } } }],
      translations: { ko: { body: '하악골 골절 수술 가이드를 위한 가상 턱뼈 모델 재구성 연구가 제13차 대한의료로봇학회 학술대회에서 구두 발표되었습니다. 제1저자로 참여했습니다.', post: '하악골 골절 수술 가이드를 위한 가상 턱뼈 모델 재구성 연구를 제13차 대한의료로봇학회 학술대회에서 구두 발표했습니다. 제1저자로 참여했습니다.\n\n석사과정에서 진행한 하악골 골절 정복 연구를 국내 학회에서 소개한 자리였고, 이 연구 흐름은 이후 우수논문상과 학술지 논문으로 이어졌습니다.' }, en: { body: 'The study on virtual jawbone model reconstruction for mandibular fracture surgery guidance was presented orally at the 13th Conference of the Korean Society of Medical Robotics. I contributed as first author.', post: 'I gave an oral presentation, as first author, on virtual jawbone model reconstruction for mandibular fracture surgery guidance at the 13th Conference of the Korean Society of Medical Robotics.\n\nIt introduced my M.S. research on mandibular fracture reduction at a domestic conference, and this line of work later led to a Best Paper Award and a journal article.' } } },
    { id: 'mandibular-research-start-2021', eventDate: '2021-12', datePrecision: 'month',
      evidence: { path: 'js/portfolio-data.js', locator: 'projects: mandibular-fracture.period, 2021.12 - 2023.02' },
      links: [{ route: 'projects/mandibular-fracture/', translations: { ko: { label: '하악골 골절 연구' }, en: { label: 'Mandibular fracture research' } } }],
      translations: { ko: { body: '치아 교합과 골절면의 기하 정보를 이용한 하악골 골절 정복 최적화 연구를 시작했습니다.', post: '치아 교합과 골절면의 기하 정보를 이용한 하악골 골절 정복 최적화 연구를 시작했습니다. 치열을 점군으로 보고, 치열궁 곡선과 단면 방향을 잡고, 치아별 구조를 색으로 구분하는 작업부터 했습니다.\n\n기하학적으로 가능한 여러 정복 위치 가운데 교합을 반영하는 재현 가능한 표적이 필요했습니다. 이 연구는 석사 학위논문과 학술지 논문으로 이어졌습니다.' }, en: { body: 'Began research on optimising mandibular fracture reduction using dental occlusion and fracture-surface geometry.', post: 'I began research on optimising mandibular fracture reduction using dental occlusion and fracture-surface geometry. The first steps were viewing the dentition as a point cloud, setting the dental arch curve and section directions, and distinguishing individual tooth structures by colour.\n\nAmong the geometrically possible reduction positions, we needed a reproducible target that reflects occlusion. This research became my M.S. thesis and a journal article.' } } },
    { id: 'ar-surgery-research-2021', eventDate: '2021-06', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[0].translations: multicentre oral and maxillofacial AR programme, 2021.06 - 2023.05' },
      links: [{ route: 'cv/', translations: { ko: { label: '연구 경력' }, en: { label: 'Research experience' } } }],
      translations: { ko: { body: '구강악안면 AR 수술 다기관 과제에 참여하기 시작했습니다. Unity 기반 AR 내비게이션의 초기·지원 개발을 맡았습니다.', post: '구강악안면 AR 수술 다기관 과제에 참여하기 시작했습니다. Unity 기반 AR 내비게이션의 초기 개발과 지원 개발을 맡았고, 과제 참여는 2023년 5월까지 이어졌습니다.\n\n석사과정 첫 해에 수술 내비게이션을 AR로 다뤄 본 경험으로, 이후 SMCNavi의 HoloLens 연결과 OMFS VR로 이어지는 XR 작업보다 앞선 일이었습니다.' }, en: { body: 'Joined a multicentre oral and maxillofacial AR surgery programme, contributing early and supporting development of Unity-based AR navigation.', post: 'I joined a multicentre oral and maxillofacial AR surgery programme, contributing early and supporting development of Unity-based AR navigation; my involvement ran until May 2023.\n\nIt was my first-year M.S. experience of surgical navigation in AR, preceding the XR work that followed in SMCNavi\'s HoloLens connection and OMFS VR.' } } },
    { id: 'dgist-masters-start-2021', eventDate: '2021-03', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[0].period: 2021.03 - 2023.02' },
      links: [{ route: 'cv/', translations: { ko: { label: '학력과 연구' }, en: { label: 'Education & research' } } }],
      translations: { ko: { body: 'DGIST 로봇및기계전자공학 석사과정을 시작하고 수술로봇및증강현실연구실의 수술내비게이션팀에서 연구했습니다.', post: 'DGIST 로봇및기계전자공학 석사과정을 시작했습니다. 수술로봇및증강현실연구실의 수술내비게이션팀에서 컴퓨터 보조 수술과 정합을 연구했습니다.\n\n학부에서 기구 설계와 로봇 제어를 공부한 뒤, 의료영상과 수술 내비게이션으로 연구를 넓힌 시점입니다.' }, en: { body: 'Started the M.S. programme in Robotics and Mechatronics Engineering at DGIST, researching with the surgical-navigation team in the Surgical Robotics and Augmented Reality Laboratory.', post: 'I started the M.S. programme in Robotics and Mechatronics Engineering at DGIST, researching computer-assisted surgery and registration with the surgical-navigation team in the Surgical Robotics and Augmented Reality Laboratory.\n\nAfter studying mechanism design and robot control as an undergraduate, this is where my research widened into medical imaging and surgical navigation.' } } },
    { id: 'kumoh-bachelors-degree-2021', eventDate: '2021-02', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'education[1].period: 2015.03 - 2021.02' },
      links: [{ route: 'cv/', translations: { ko: { label: '학력' }, en: { label: 'Education' } } }],
      translations: { ko: { body: '금오공과대학교에서 기계시스템공학 학사학위를 취득했습니다. 학부에서 기구 설계, 기구학 모델링, 로봇 제어를 공부했습니다.', post: '금오공과대학교에서 기계시스템공학 학사학위를 취득했습니다. 학부에서 기구 설계, 기구학 모델링, 로봇 제어를 공부했고, 2019년부터 System & Vision Lab.에서 학부연구생으로 연구했습니다.\n\n마지막 학기에는 5절 링크 4족 보행 로봇 설계·제작을 마무리하고 특허 출원까지 이어 갔습니다.' }, en: { body: 'Completed my B.S. in Mechanical System Engineering at Kumoh National Institute of Technology, with undergraduate work in mechanism design, kinematic modelling, and robot control.', post: 'I completed my B.S. in Mechanical System Engineering at Kumoh National Institute of Technology, studying mechanism design, kinematic modelling and robot control, and working as an undergraduate researcher in the System & Vision Lab. from 2019.\n\nIn my final term I finished designing and building the five-bar-linkage quadruped robot and took it through to a patent application.' } } },
    { id: 'quadruped-patent-application-2021', eventDate: '2021-01', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[3].filed: 2021.01' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허와 학부 연구' }, en: { label: 'Patents & undergraduate research' } } }],
      translations: { ko: { body: '다관절 링크구조를 이용한 4족 보행 로봇에 관한 특허가 출원되었습니다.', post: '다관절 링크구조를 이용한 4족 보행 로봇에 관한 특허가 출원되었습니다. 2020년 4월부터 직접 설계하고 만든 5절 링크 기반 4족 보행 로봇이 바탕입니다.\n\n특허 도면은 로봇 전체와 5절 링크 다리를 모델링한 CAD에서 출발했습니다.' }, en: { body: 'A patent application was filed for a quadruped walking robot using a multi-joint link structure.', post: 'A patent application was filed for a quadruped walking robot using a multi-joint link structure, based on the five-bar-linkage quadruped I had designed and built since April 2020.\n\nThe patent drawings started from my CAD models of the whole robot and its five-bar linkage leg.' } } },
    { id: 'quadruped-engineering-award-2020', eventDate: '2020', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[2]: 2020 Engineering Fair; education[1]: quadruped robot' },
      links: [{ route: 'cv/', translations: { ko: { label: '학부 연구와 수상' }, en: { label: 'Undergraduate research & awards' } } }],
      translations: { ko: { body: '5절 링크 기반 4족 보행 로봇 프로젝트가 금오공과대학교 엔지니어링 페어 장려상을 받았습니다. 기구 설계, 기구학 모델링과 제어 구현을 수행했습니다.', post: '5절 링크 기반 4족 보행 로봇 프로젝트가 금오공과대학교 엔지니어링 페어 장려상을 받았습니다. 기구 설계, 기구학 모델링, 제어 구현을 직접 수행했습니다.\n\n흰 링크로 몸체를 다시 만들고 서보와 제어 보드를 연결해, 받침 위에서 다리가 움직이는 단계까지 만들었습니다. 설계가 실제 장치가 되는 과정을 처음부터 끝까지 겪은 프로젝트입니다.' }, en: { body: 'The five-bar-linkage quadruped robot project received an Encouragement Prize at the Kumoh Engineering Fair. My work covered mechanism design, kinematic modelling, and control implementation.', post: 'My five-bar-linkage quadruped robot project received an Encouragement Prize at the Kumoh Engineering Fair. I carried out the mechanism design, kinematic modelling and control implementation.\n\nI rebuilt the body with white linkages and wired servos to a control board until the legs moved on a stand. It took me through the whole path from a design to a physical device.' } } },
    { id: 'ros-training-award-2020', eventDate: '2020', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[3]: 2020 ROS-based autonomous-driving training' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: 'ROS 기반 자율주행 교육 경진에서 동상을 받았습니다.', post: 'ROS 기반 자율주행 교육 경진에서 동상을 받았습니다. 기계시스템공학을 공부하던 학부 시절, ROS로 자율주행을 다룬 교육 프로그램의 경진 결과입니다.' }, en: { body: 'Received a Bronze Prize in ROS-based autonomous-driving training.', post: 'I received a Bronze Prize in a ROS-based autonomous-driving training competition, the result of a training programme on autonomous driving with ROS during my undergraduate studies in mechanical system engineering.' } } },
    { id: 'hanger-patent-application-2019', eventDate: '2019-08', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[4].filed: 2019.08' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허 목록' }, en: { label: 'Patent list' } } }],
      translations: { ko: { body: '탄성부를 포함하는 옷걸이에 관한 특허가 출원되었습니다.', post: '탄성부를 포함하는 옷걸이에 관한 특허가 출원되었습니다. 발명동아리 활동을 하던 학부 시절에 낸 특허 출원 가운데 하나입니다.' }, en: { body: 'A patent application was filed for a clothes hanger with an elastic section.', post: 'A patent application was filed for a clothes hanger with an elastic section, one of the applications I filed as an undergraduate during my invention-club years.' } } },
    { id: 'carrier-patent-application-2019', eventDate: '2019-01', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[5].filed: 2019.01' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허 목록' }, en: { label: 'Patent list' } } }],
      translations: { ko: { body: '조립하여 수납공간을 조절할 수 있는 캐리어에 관한 특허가 출원되었습니다.', post: '조립하여 수납공간을 조절할 수 있는 캐리어에 관한 특허가 출원되었습니다. 발명동아리 활동을 하던 학부 시절에 낸 특허 출원 가운데 하나입니다.' }, en: { body: 'A patent application was filed for an assemblable carrier with adjustable storage space.', post: 'A patent application was filed for an assemblable carrier with adjustable storage space, one of the applications I filed as an undergraduate during my invention-club years.' } } },
    { id: 'ism-launcher-paper-2019', eventDate: '2019-01-25', datePrecision: 'day',
      evidence: { path: 'data/public-cv.json', locator: 'publications[6]: Design of Ping-Pong Ball Launcher, ISM 2019', dateSource: 'data/activity-media.json M183 photo, 2019-01-25' },
      links: [{ route: 'cv/', translations: { ko: { label: '논문·학회 발표' }, en: { label: 'Publications & presentations' } } }],
      translations: { ko: { body: '탁구공 발사장치 설계 연구가 ISM 2019 국제 메카트로닉스 심포지엄의 학회 논문으로 발표되었습니다. 제1저자로 참여했습니다.', post: '탁구공 발사장치 설계 연구(Design of Ping-Pong Ball Launcher)를 ISM 2019 국제 메카트로닉스 심포지엄에서 학회 논문으로 발표했습니다. 제1저자로 참여했고, 현장에서는 포스터로 발표했습니다.\n\n학부 시절 제1저자로 쓴 학회 논문으로, 정장 차림의 참가자들과 단체 사진도 남겼습니다.' }, en: { body: 'Design of Ping-Pong Ball Launcher was presented as a conference paper at ISM 2019, the International Symposium on Mechatronics. I contributed as first author.', post: 'I presented Design of Ping-Pong Ball Launcher as a conference paper at ISM 2019, the International Symposium on Mechatronics, as first author, with a poster on site.\n\nIt was a first-author conference paper from my undergraduate years, and I left with a group photo alongside the other participants.' } } },
    { id: 'triz-grand-prize-2019', eventDate: '2019', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[4]: 2019 International TRIZ Competition' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: '국제 TRIZ 경진대회 대상을 받았습니다.', post: '국제 TRIZ 경진대회에서 대상을 받았습니다. 시상이 끝난 뒤 인증서를 든 참가자들과 나란히 사진을 남겼습니다.' }, en: { body: 'Received the Grand Prize at the International TRIZ Competition.', post: 'I received the Grand Prize at the International TRIZ Competition, and after the ceremony I stood for a photo with the other participants holding their certificates.' } } },
    { id: 'startup-idea-award-2019', eventDate: '2019', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[5]: 2019 Startup Idea Competition' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: '금오공과대학교 창업아이디어 경진대회 최우수상을 받았습니다.', post: '금오공과대학교 창업아이디어 경진대회에서 최우수상을 받았습니다. 세 명이 함께한 팀으로 수상했습니다.' }, en: { body: 'Received the Grand Prize in the Startup Idea Competition at Kumoh National Institute of Technology.', post: 'I received the Grand Prize in the Startup Idea Competition at Kumoh National Institute of Technology, as part of a team of three.' } } },
    { id: 'invention-sponsor-award-2019', eventDate: '2019', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[6]: 2019 University Creative Invention Contest' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: '대학창의발명대회에서 후원기관상을 받았습니다.', post: '2019 대학창의발명대회에서 후원기관상을 받았습니다. 시상식 무대 앞에서 팀원들과 함께 상장을 들었습니다.' }, en: { body: 'Received a Sponsor’s Award at the University Creative Invention Contest.', post: 'I received a Sponsor\'s Award at the 2019 University Creative Invention Contest, holding the certificate with my teammates in front of the stage.' } } },
    { id: 'green-earth-award-2019', eventDate: '2019', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[7]: 2019 GREEN Earth Competition' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: 'GREEN 지구 공모전에서 우수상을 받았습니다.', post: 'GREEN 지구 공모전에서 우수상을 받았습니다. 발명동아리 활동과 함께 여러 공모전에 도전하던 2019년의 결과 가운데 하나입니다.' }, en: { body: 'Received an Excellence Award in the GREEN Earth Competition.', post: 'I received an Excellence Award in the GREEN Earth Competition, one of several competition results from 2019, a year I spent entering contests alongside invention-club work.' } } },
    { id: 'undergraduate-research-2019', eventDate: '2019', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'education[1].translations: System & Vision Lab undergraduate researcher, 2019 - 2020' },
      links: [{ route: 'cv/', translations: { ko: { label: '학부 연구' }, en: { label: 'Undergraduate research' } } }],
      translations: { ko: { body: 'System & Vision Lab.에서 학부연구생으로 연구를 시작했습니다.', post: '금오공과대학교 System & Vision Lab.에서 학부연구생으로 연구를 시작했습니다. 학부연구생 활동은 2020년까지 이어졌습니다.' }, en: { body: 'Started undergraduate research in the System & Vision Lab.', post: 'I started undergraduate research in the System & Vision Lab. at Kumoh National Institute of Technology, and continued as an undergraduate researcher through 2020.' } } },
    { id: 'paper-cup-patent-application-2015', eventDate: '2015-08', datePrecision: 'month',
      evidence: { path: 'data/public-cv.json', locator: 'patents[6].filed: 2015.08' },
      links: [{ route: 'cv/', translations: { ko: { label: '특허 목록' }, en: { label: 'Patent list' } } }],
      translations: { ko: { body: '일회용 종이컵 수거함에 관한 특허가 출원되었습니다.', post: '일회용 종이컵 수거함에 관한 특허가 출원되었습니다. 대학에 들어간 첫 해에 낸 특허 출원으로, 같은 해 대학창의발명대회 우수상도 받았습니다.' }, en: { body: 'A patent application was filed for a disposable paper-cup collection bin.', post: 'A patent application was filed for a disposable paper-cup collection bin. It was filed in my first university year, the same year I received an Excellence Award at the University Creative Invention Contest.' } } },
    { id: 'invention-excellence-award-2015', eventDate: '2015', datePrecision: 'year',
      evidence: { path: 'data/public-cv.json', locator: 'awards[8]: 2015 University Creative Invention Contest' },
      links: [{ route: 'cv/', translations: { ko: { label: '수상 목록' }, en: { label: 'Awards' } } }],
      translations: { ko: { body: '대학창의발명대회에서 우수상을 받았습니다.', post: '대학창의발명대회에서 우수상을 받았습니다. 대학 첫 해의 수상이었고, 2019년에는 같은 대회에서 후원기관상을 받았습니다.' }, en: { body: 'Received an Excellence Award at the University Creative Invention Contest.', post: 'I received an Excellence Award at the University Creative Invention Contest in my first university year; in 2019 I received a Sponsor\'s Award at the same contest.' } } }
  ];

  var pipeline = {
    translations: { ko: { label: '기술 파이프라인', tools: '도구 레이어' }, en: { label: 'Technical pipeline', tools: 'Tooling layer' } },
    stages: [
      { n: 1, id: 'sensing', thumb: 'assets/pipeline/stage-1.webp', translations: { ko: { title: '영상·센서', blurb: 'CT·구강 스캔·ToF·LiDAR 입력' }, en: { title: 'Imaging & sensors', blurb: 'CT, intraoral scans, ToF and LiDAR input' } } },
      { n: 2, id: 'models', thumb: 'assets/pipeline/stage-2.webp', translations: { ko: { title: '모델·특징점', blurb: '치아·악안면 특징점, 대차·바퀴 분할' }, en: { title: 'Models & landmarks', blurb: 'Dental and craniofacial landmarks, cart and wheel segmentation' } } },
      { n: 3, id: 'registration', thumb: 'assets/pipeline/stage-3.webp', translations: { ko: { title: '정합', blurb: '영상-환자·STL 기준·ICP 정합' }, en: { title: 'Registration', blurb: 'Image-to-patient, STL-referenced and ICP registration' } } },
      { n: 4, id: 'tracking', thumb: 'assets/pipeline/stage-4.webp', translations: { ko: { title: '추적', blurb: '광학 마커 6DoF, 호흡 파형' }, en: { title: 'Tracking', blurb: 'Optical-marker 6DoF, breathing waveform' } } },
      { n: 5, id: 'planning', thumb: 'assets/pipeline/stage-5.webp', translations: { ko: { title: '계획·내비·시각화', blurb: '수술 계획·내비게이션·XR 표시' }, en: { title: 'Planning, navigation & visualisation', blurb: 'Surgical planning, navigation and XR display' } } }
    ],
    placements: [
      { slug: 'unmanned-forklift', primary: 1, spans: [1, 2, 3, 4], translations: { ko: { chip: '무인지게차' }, en: { chip: 'Autonomous forklift' } } },
      { slug: 'respiratory-surface-guidance', primary: 1, spans: [1, 3, 4], translations: { ko: { chip: 'SGRT 호흡추적' }, en: { chip: 'SGRT breathing tracking' } } },
      { slug: 'mandibular-fracture', primary: 2, spans: [2, 3, 5], translations: { ko: { chip: '하악골 골절 정복' }, en: { chip: 'Mandibular fracture reduction' } } },
      { slug: 'digital-occlusion-workflow', primary: 2, spans: [1, 2, 5], translations: { ko: { chip: '디지털 교합' }, en: { chip: 'Digital occlusion' } } },
      { slug: 'surgical-navigation', primary: 3, spans: [3, 4, 5], translations: { ko: { chip: '수술 내비게이션' }, en: { chip: 'Surgical navigation' } } },
      { slug: 'skadi-tracking-software', primary: 4, spans: [4, 5], translations: { ko: { chip: 'SKADI' }, en: { chip: 'SKADI' } } },
      { slug: 'rtms-navigation', primary: 5, spans: [3, 4, 5], translations: { ko: { chip: 'NeuroPilot' }, en: { chip: 'NeuroPilot' } } },
      { slug: 'life-careverse', primary: 5, spans: [5], translations: { ko: { chip: 'OMFS VR' }, en: { chip: 'OMFS VR' } } }
    ],
    tools: [{ slug: 'ai-build-lab', translations: { ko: { chip: 'AI Build Lab' }, en: { chip: 'AI Build Lab' } } }]
  };

  return {
    homeProjectSlugs: ['digital-occlusion-workflow', 'mandibular-fracture', 'surgical-navigation'],
    news: news,
    pipeline: pipeline,
    capabilities: capabilities,
    tiers: tiers,
    impactMetrics: impactMetrics,
    projects: projects,
    highlights: highlights
  };
});

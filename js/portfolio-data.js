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
      methods: ['ToF-RGB calibration', 'Segmentation', 'LiDAR', 'Behaviour trees'],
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
    { key: 'surgical-robotics', slugs: ['surgical-navigation', 'digital-occlusion-workflow', 'mandibular-fracture'], translations: { ko: { label: '수술 로보틱스·내비게이션' }, en: { label: 'Surgical Robotics & Navigation' } } },
    { key: 'xr', slugs: ['life-careverse'], translations: { ko: { label: 'XR·공간 시각화' }, en: { label: 'XR & Spatial Visualization' } } },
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
      tech: ['HoloLens 2', 'Optical tracking', '3D Slicer', 'Unity', 'MRTK', 'OpenIGTLink', 'Holographic Remoting', 'C++', 'Qt 6'],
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
            did: ['아키텍처 설계·주 개발', '추적·정합·캘리브레이션·HoloLens 확장', '2026 OprNavi·OmfsNavi 재구성'],
            result: ['6개 구강악안면 워크플로 구현·시연', 'SMCNavi→HoloLens 팬텀 통합 시험'],
            team: ['DIGITRACK·삼성서울병원 연구 협력', '요구사항·수용 기준 공동 검토']
          },
          sections: {
            'smcnavi-overview': { items: ['맞춤형 3D Slicer 데스크톱 플랫폼', 'DICOM·3D 모델 로딩, MPR·3D 시각화', 'HoloLens 기능은 별도 PC 확장', '2023 내비 참여 → 2025 SMCNavi 본격 구현', '연구진 요구 → 수술별 모듈·사용 안내'] },
            'smcnavi-workflows': { items: ['상악종양 제거술 내비게이션', '하악종양 제거술 내비게이션', '양악수술 내비게이션', '하악운동 트래킹', '골이식 위치설정', '광대·안와 골절 미러링'] },
            'system-architecture': { items: ['광학 추적 → SMCNavi 변환·정합·워크플로', 'OpenIGTLink → PC 확장(변환·영상·모델)', 'Holographic Remoting ↔ HoloLens 2'] },
            'registration-calibration': { items: ['실시간 마커 추적 연동', '영상·환자·마커·기구 좌표 변환 체인', '환자 정합·정합 상태 피드백', '마커·비표준·장기구 캘리브레이션', '미러 평면 정합·피봇점 설정'] },
            'hololens-interface': { items: ['OpenIGTLink 변환·영상·모델 교환', 'Unity·MRTK PC 렌더링·공간 배치', 'Holographic Remoting으로 HoloLens 2 표시', '상호작용 입력을 PC 확장으로 반환', '광학 추적·SMCNavi·HoloLens 팬텀 시험', 'HoloLens 확장은 2024–2025 종료', 'Galaxy XR 미러링 실험(2025.11–2026.01)'] },
            'navigation-lineage': { items: ['핸즈프리 조작 PoC(풋스위치·음성)', 'OprNavi: 범용 케이스 기반 내비', '안전 마진·끝점–표면 가이던스', 'OmfsNavi: C++ 기반 재구성(진행 중)', '독립 확인점으로 정합 재확인', '수술 계획 불러오기 기능 추가(2026.11)'] }
          },
          sceneCaption: '팬텀 실험 구성과 좌표 정합 체인(합성 형상)',
          leadCaption: 'HoloLens 확장(2024–2025, 종료) — 디지털 트윈·추적 기구·영상 표시 연결 시연'
        },
        en: {
          thesis: 'Registration, tracking, and calibration in 3D Slicer, rebuilt as OprNavi and OmfsNavi',
          tags: ['3D Slicer', 'Optical tracking', 'OpenIGTLink', 'C++ · Qt 6', 'HoloLens 2'],
          brief: {
            problem: ['Images, patient, tools, and display were fragmented', 'Registration state and data flow hard to inspect'],
            did: ['Architecture and main development', 'Tracking, registration, calibration, HoloLens extension', '2026 OprNavi and OmfsNavi rebuild'],
            result: ['Six oral and maxillofacial workflows built and demonstrated', 'SMCNavi-to-HoloLens phantom integration tests'],
            team: ['DIGITRACK and Samsung Medical Center research collaboration', 'Joint review of requirements and acceptance criteria']
          },
          sections: {
            'smcnavi-overview': { items: ['Custom 3D Slicer desktop platform', 'DICOM and 3D model loading, MPR and 3D views', 'HoloLens features as a separate PC extension', 'Navigation work from 2023, SMCNavi build from 2025', 'Researcher needs → procedure modules, user guide'] },
            'smcnavi-workflows': { items: ['Maxillary tumour resection navigation', 'Mandibular tumour resection navigation', 'Orthognathic surgery navigation', 'Mandibular motion tracking', 'Bone-graft positioning', 'Zygomatic and orbital fracture mirroring'] },
            'system-architecture': { items: ['Optical tracking → SMCNavi transforms, registration, workflows', 'OpenIGTLink → PC extension (transforms, images, models)', 'Holographic Remoting ↔ HoloLens 2'] },
            'registration-calibration': { items: ['Live optical-marker tracking', 'Image, patient, marker, and tool transform chain', 'Patient registration with state feedback', 'Marker, non-standard, and long-tool calibration', 'Mirror-plane registration and pivot setup'] },
            'hololens-interface': { items: ['OpenIGTLink exchange of transforms, images, models', 'Unity and MRTK rendering and placement on the PC', 'HoloLens 2 display via Holographic Remoting', 'Interaction input returned to the PC extension', 'Tracker, SMCNavi, and HoloLens phantom tests', 'HoloLens extension ended 2024–2025', 'Galaxy XR mirroring experiment (2025.11–2026.01)'] },
            'navigation-lineage': { items: ['Hands-free control PoC (foot switch, voice)', 'OprNavi: general case-based navigation', 'Safety margin, tip-to-surface guidance', 'OmfsNavi: C++ rebuild, in progress', 'Independent check point after registration', 'Surgical-plan import added (2026.11)'] }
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
            { start: 54, end: 59.5, text: '2026년 OprNavi와 OmfsNavi로 재구성' }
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
            { start: 54, end: 59.5, text: 'Rebuilt in 2026 as OprNavi and OmfsNavi' }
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
          summary: 'DIGITRACK이 삼성서울병원과 연구 협력으로 개발한 SMCNavi 플랫폼과 HoloLens 확장입니다. 2026년 OprNavi를 거쳐 OmfsNavi(C++ 재구성)로 이어집니다.',
          problem: '구강악안면 내비게이션은 의료영상, 환자와 기구 좌표, 수술별 도구, 공간 표시가 한 흐름으로 맞아야 하지만 기능이 분절되면 정합 상태와 데이터 흐름을 검토하기 어렵습니다.',
          roleLabel: '3D 의료영상·수술내비게이션 개발자',
          role: '전체 소프트웨어 아키텍처를 설계하고 DICOM·3D 모델 로딩, MPR·3D 시각화, 광학 추적 연동, 영상·환자·마커·기구 좌표 변환, 환자 정합과 피드백, 마커·비표준·장기구 캘리브레이션, 6개 워크플로와 미러링, HoloLens–PC 통신·공간 표시·상호작용, 팬텀 통합 시험의 주 구현을 맡았습니다. 2026년에는 핸즈프리 조작 PoC(풋스위치·음성)를 만들었고, 범용 케이스 기반 내비게이션 OprNavi를 거쳐 C++ 기반 OmfsNavi로 재구성하고 있습니다.',
          teamResult: 'DIGITRACK과 삼성서울병원 연구팀은 임상 워크플로와 요구사항 맥락, 수용 검토 기준, 통합 시연을 공동으로 검토했습니다.',
          evidence: '두 전체 길이 영상과 화면·좌표계·기구·팬텀 그림은 위치, 모델, 영상, 상호작용 데이터가 SMCNavi에서 HoloLens 경로까지 연결된 연구 프로토타입을 보여줍니다.',
          limitation: '실물 정확도 시험과 장시간 안정성은 검증되지 않았습니다. 이 사례는 생산 배포, 실제 수술 사용, 임상 효능·안전성·정확도를 주장하지 않습니다.',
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
          summary: 'The SMCNavi platform and HoloLens extension developed by DIGITRACK with Samsung Medical Center in a research collaboration. In 2026 it continued through OprNavi into OmfsNavi, a C++ rebuild.',
          problem: 'Oral and maxillofacial navigation must align medical images, patient and instrument coordinates, procedure-specific tools, and spatial presentation in one flow; fragmented functions make registration state and data flow difficult to inspect.',
          roleLabel: '3D Medical Imaging · Surgical Navigation Developer',
          role: 'Designed the overall software architecture and served as the primary implementer for DICOM and 3D-model loading, MPR and 3D visualisation, optical-tracking integration, image/patient/marker/instrument transforms, patient registration and feedback, marker/non-standard/long-instrument calibration, six workflows and mirroring, HoloLens–PC communication and interaction, and phantom integration tests. In 2026 I built a hands-free control PoC (foot switch and voice), and I am rebuilding the work as the C++-based OmfsNavi by way of OprNavi, a general case-based navigation.',
          teamResult: 'The DIGITRACK and Samsung Medical Center research team jointly reviewed the clinical-workflow and requirements context, acceptance criteria, and integration demonstrations.',
          evidence: 'Two full-length videos and interface, coordinate-frame, instrument, and phantom figures show a working research prototype carrying position, model, image, and interaction data from SMCNavi through the HoloLens path.',
          limitation: 'Accuracy testing on physical systems and long-duration stability have not been verified. This case does not claim production deployment, use in real surgery, or clinical efficacy, safety, or accuracy.',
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
              items: ['실시간 도구·마커 추적 연동', '영상·환자·마커·기구 좌표계 사이의 변환 체인', '환자 정합과 정합 상태 피드백', '환자·기구 마커 캘리브레이션', '비표준 기구와 장기구 캘리브레이션', '미러 평면 정합과 피봇점 설정']
            },
            en: {
              heading: 'Tracking, registration, and calibration',
              body: 'Built explicit transform paths between the patient, instruments, and image models so the inputs and feedback at each stage could be inspected.',
              items: ['Live tool and marker tracking integration', 'Transform chain across image, patient, marker, and instrument frames', 'Patient registration and registration-state feedback', 'Patient and instrument marker calibration', 'Non-standard and long-instrument calibration', 'Mirror-plane registration with pivot-point setting']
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
              items: ['OpenIGTLink를 통한 변환과 승인된 영상·모델 데이터 교환', 'Unity·MRTK 기반 PC 렌더링과 공간 배치', 'Holographic Remoting을 통한 HoloLens 2 표시', 'HoloLens 상호작용 입력의 PC 확장 반환', '광학 추적·SMCNavi·HoloLens 팬텀 통합 시험', '2025.11–2026.01 Galaxy XR 화면 미러링 실험']
            },
            en: {
              heading: 'HoloLens spatial interface (2024–2025, ended)',
              body: 'Rendered SMCNavi-owned registration and workflow state in a separate PC extension and connected it to HoloLens 2 spatial presentation and interaction. The HoloLens path ran in 2024–2025 and has ended.',
              items: ['Transform and approved image/model exchange through OpenIGTLink', 'PC rendering and spatial placement with Unity and MRTK', 'HoloLens 2 presentation through Holographic Remoting', 'Return of HoloLens interaction input to the PC extension', 'Phantom integration tests across optical tracking, SMCNavi, and HoloLens', 'Nov 2025 – Jan 2026: Galaxy XR screen-mirroring experiment']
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
              heading: '2026 — SMCNavi에서 OprNavi·OmfsNavi로',
              body: 'SMCNavi 이후 2026년에는 조작 PoC를 거쳐 범용 케이스 기반 내비게이션 OprNavi를 만들었고, 이를 C++ 기반 OmfsNavi로 재구성하고 있습니다. 회사 업무이며 이 사례는 제품 배포나 임상 사용을 주장하지 않습니다.',
              items: ['핸즈프리 조작 PoC: 풋스위치·음성', 'OprNavi: 범용 케이스 기반 내비게이션, 안전 마진, 끝점–표면 가이던스', 'OmfsNavi: C++ 기반 재구성(진행 중)', 'OmfsNavi: 정합에 쓰지 않는 독립 확인점, 수술 계획 불러오기']
            },
            en: {
              heading: '2026 — From SMCNavi to OprNavi and OmfsNavi',
              body: 'After SMCNavi, 2026 work moved through a control PoC to OprNavi, a general case-based navigation, which is now being rebuilt as the C++-based OmfsNavi. This is company work, and the case does not claim product deployment or clinical use.',
              items: ['Hands-free control PoC: foot switch and voice', 'OprNavi: general case-based navigation, safety margin, tip-to-surface guidance', 'OmfsNavi: C++ rebuild, in progress', 'OmfsNavi: independent check point not used for registration, surgical-plan import']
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
          thesis: '치아 교합을 기준으로 골절편 위치를 찾는 3D 정합·최적화',
          tags: ['Python', 'Open3D', 'PCA', 'ICP', 'CLPSO', '3D Slicer'],
          brief: {
            problem: ['정복 위치 후보가 여럿', '교합을 반영한 재현 가능한 표적 부재'],
            did: ['교합 기반 정복 표적 정의', '특징점·최적화·시뮬레이터 설계', '실험·분석·논문 공동 리드'],
            result: ['모의 골절 8건, 원래 턱뼈와 오차 0.30 ± 0.34 mm', 'JIIM 2024 (SCIE Q1) 공동 제1저자'],
            team: ['ACCAS 2022·국내 학회 발표', '2023 우수논문상']
          },
          points: ['치아 랜드마크·골절 단면 특징점 추출', '상악 치열궁 기준 골절편 초기 정렬', 'CLPSO로 골절편 위치 최적화', '표면 거리 맵으로 정복 결과 비교'],
          sceneCaption: '골절편 정복 최적화 개념도(합성 형상)'
        },
        en: {
          thesis: '3D registration and optimization that places fragments by dental occlusion',
          tags: ['Python', 'Open3D', 'PCA', 'ICP', 'CLPSO', '3D Slicer'],
          brief: {
            problem: ['Many plausible reductions', 'No reproducible occlusion-based target'],
            did: ['Defined occlusion as the reduction target', 'Designed features, optimizer, and simulator', 'Co-led experiments, analysis, and paper'],
            result: ['0.30 ± 0.34 mm error vs. pre-fracture jaw, eight simulated cases', 'JIIM 2024 (SCIE Q1), joint first author'],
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
      tech: ['3D Slicer', 'C++', 'Qt 6', 'Python', 'VTK', 'PyBullet', 'SOFA'],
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
              body: '2023.04–2023.12 유지보수·검증을 담당했던 이전 애플리케이션에서는 특징점 추출이 별도 도구로 분리되어 모델 확대·축소와 이동, 참고 사진 대조가 불편했습니다. 교합은 필요한 여러 시점을 함께 보기 어려웠고 저장·불러오기가 작업 흐름과 분리되어 있었습니다. 악안면 특징점을 활용하지 못했고 결과를 읽는 평가 화면도 충분히 설계되지 않았습니다. 임상 지식과 일부 협업 알고리즘은 이어받되, 2026.03부터 애플리케이션 구조와 워크플로우를 다시 설계했습니다. 그 사이 2025.09–10에는 이전 교합 시뮬레이터를 정리하며 6-DOF 변환 도구와 평가 유틸리티를 맡았고, 이 경험이 재구축의 출발점이 되었습니다. 2026.04에는 구강 스캔 특징점 주석 PoC 도구(PySide6·VTK)를 만들어 이 워크플로우에 들어가는 특징점 데이터 작성을 지원했습니다.'
            },
            en: {
              heading: 'Why the workflow was redesigned',
              body: 'In the earlier application that I maintained and validated from 2023.04 to 2023.12, landmark extraction was separated into another tool, making zoom, pan, and reference-image comparison awkward. Occlusion lacked the views needed for simultaneous comparison, while save/load sat outside the working flow. Maxillofacial landmarks were not used and the evaluation screen was under-designed. Clinical knowledge and some collaborative algorithms carry forward, but the application structure and workflow have been redesigned since 2026.03. In between, during 2025.09–10, I tidied up the earlier occlusion simulator and handled a 6-DOF transform tool and an evaluation utility; that work became the starting point for the rebuild. In 2026.04 I built a proof-of-concept oral-scan landmark annotation tool (PySide6 and VTK) that supports preparing the landmark data fed into this workflow.'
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
            ko: { heading: 'Custom App 아키텍처와 소유권', body: '3D Slicer Custom App의 C++/Qt 셸, Python 워크플로우 모듈, 공통 상태·라이브러리를 한 구조로 설계했습니다. 협업 알고리즘과 엔진은 개인 구현으로 재귀속하지 않고, 이를 상태 흐름·UI·가시화·평가로 통합한 범위를 구분합니다. AI 특징점 모델은 앱과 분리해 실행합니다.', items: ['C++/Qt 셸과 Python 워크플로우 모듈', '공통 상태·라이브러리', 'AI 특징점 모델 분리 실행'] },
            en: { heading: 'Custom App architecture and ownership', body: 'The 3D Slicer Custom App is structured around a C++/Qt shell, Python workflow modules, and shared state and libraries. Collaborative algorithms and engines are not reassigned as individual implementations; the individually owned integration into state flow, UI, visualization, and evaluation remains explicit. The AI landmark model runs separately from the app.', items: ['C++/Qt shell with Python workflow modules', 'Shared state and library', 'AI landmark model run separately'] }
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
                '검증 중: 연구진이 개발·시연 빌드를 직접 사용하며 워크플로우 사용성과 교합 결과를 검토',
                '주장하지 않음: 병원 설치, 실제 수술 사용, 의료기기 상태, 임상 효능·정확도·안전성, 화면 예시값의 성능 해석'
              ]
            },
            en: {
              heading: 'Current validation state and limitations',
              body: 'Functional operation and clinical applicability remain separate claims.',
              items: [
                'Implemented: working models composed from four source STLs, dental and maxillofacial landmarks, anatomical frames, automatic occlusion, 6-DOF and contact analysis, grinding re-evaluation loop, evaluation, and export',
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
            ko: { heading: '디지털 교합에서 전체 수술계획으로', body: '다음 연구 방향은 정상 교합 기반 하악 운동을 연결하고, 장기적으로 디지털 교합·계측·하악 운동을 포함하는 전체 구강악안면 수술계획 소프트웨어로 확장하는 것입니다. 이는 구현 완료가 아닌 삼성서울병원과 DIGITRACK의 장기 R&D 방향입니다. 절골·분절·가이드 계획(설계 단계, 미구현)도 이 방향에 속합니다.' },
            en: { heading: 'From digital occlusion to complete surgical planning', body: 'The next research direction connects normal-occlusion-based mandibular motion and, over the longer term, expands toward complete oral and maxillofacial surgical-planning software spanning digital occlusion, measurement, and mandibular motion. This is the long-term Samsung Medical Center and DIGITRACK R&D direction, not completed functionality. Osteotomy, segment, and guide planning (design stage, not implemented) belongs to this direction.' }
          }
        }
      ],
      blocks: [],
      links: [],
      // Web-only condensed copy; excluded from the PDF source digest.
      web: {
        ko: {
          thesis: '분리된 특징점·교합·평가 기능을 한 앱의 end-to-end 워크플로로 재설계',
          tags: ['3D Slicer', 'C++ · Qt', 'Python', 'VTK', 'PyBullet'],
          brief: {
            problem: ['특징점 앱 분리·참고 이미지 대조 불편', '다중 시점 교합·저장·평가 화면 미통합'],
            did: ['기술 리드·메인 개발자', 'Custom App 아키텍처·end-to-end UI/UX', '엔진 통합·평가·내보내기·패키징'],
            result: ['7단계 워크플로가 동작하는 개발 빌드', '구강 스캔 특징점 주석 PoC 도구'],
            team: ['연구진의 지표 정의·빌드 직접 검토', '병원 제공 AI 특징점 모델·교합 엔진 지원']
          },
          sections: {
            'redesign-background': { items: ['2023.04–12 이전 앱 유지보수·검증', '2025.09–10 이전 교합 시뮬레이터 정리', '2026.03 구조·워크플로 재설계 시작', '2026.04 특징점 주석 PoC 도구(PySide6·VTK)'] },
            'integrated-workflow': { items: ['원본 STL 4개 → 작업 모델 합성', '치아 30개·악안면 30개 특징점 입력·가시화', '특징점 기반 해부학적 좌표계', '자동 교합·악궁 중점 6-DOF·피봇 회전', '접촉 상태·거리 가시화', '그라인딩 후 재교합·재평가 루프', 'Midline·Overjet·Overbite 목표값 지표', 'RMSE·Gap·FRE, 판정 요약·PNG·CSV·HTML 리포트'] },
            'user-centered-decisions': { items: ['특징점 입력 화면 옆 참고 이미지', '다중 시점 교합 비교', '저장·불러오기 흐름 통합', '시뮬레이션 재생바·피봇 회전 핸들', '모델 투명도·특징점 가시성 제어'] },
            'system-architecture': { items: ['C++/Qt 셸 + Python 워크플로 모듈', '공통 상태·라이브러리', '협업 알고리즘은 통합 범위로 구분', 'AI 특징점 모델을 앱과 분리해 실행'] },
            'verification-boundary': { hidden: true },
            'long-term-direction': { items: ['정상 교합 기반 하악 운동 연결', '전체 구강악안면 수술계획으로 확장(장기 방향)', '절골·분절·가이드 계획(설계 단계, 미구현)'] }
          },
          sceneCaption: '디지털 교합 워크플로 개념도(합성 형상)'
        },
        en: {
          thesis: 'Separate landmark, occlusion, and evaluation tools redesigned as one end-to-end app',
          tags: ['3D Slicer', 'C++ · Qt', 'Python', 'VTK', 'PyBullet'],
          brief: {
            problem: ['Landmark app separate from reference images', 'Occlusion views, saving, evaluation not integrated'],
            did: ['Technical lead and main developer', 'Custom App architecture and end-to-end UI/UX', 'Engine integration, evaluation, export, packaging'],
            result: ['Development build running the 7-step workflow', 'Intraoral-scan landmark annotation PoC tool'],
            team: ['Researchers define metrics and review builds', 'Hospital-provided AI landmark model; occlusion-engine support']
          },
          sections: {
            'redesign-background': { items: ['2023.04–12 maintained and verified the previous app', '2025.09–10 tidied up the earlier occlusion simulator', '2026.03 redesign of structure and workflow', '2026.04 landmark annotation PoC (PySide6, VTK)'] },
            'integrated-workflow': { items: ['Four source STLs → composed working models', '30 dental and 30 maxillofacial landmarks', 'Landmark-based anatomical frame', 'Auto occlusion, arch-centre 6-DOF, pivot rotation', 'Contact state and distance display', 'Grinding, then re-occlusion and re-evaluation loop', 'Midline, Overjet, Overbite target metrics', 'RMSE, Gap, FRE; verdict summary; PNG, CSV, HTML reports'] },
            'user-centered-decisions': { items: ['Reference image beside landmark input', 'Multi-view occlusion comparison', 'Integrated save and load', 'Simulation playback bar and pivot handle', 'Model transparency and landmark visibility'] },
            'system-architecture': { items: ['C++/Qt shell + Python workflow modules', 'Shared state and libraries', 'Collaborator algorithms kept as integration scope', 'AI landmark model kept separate from the app'] },
            'verification-boundary': { hidden: true },
            'long-term-direction': { items: ['Mandibular motion from normal occlusion', 'Toward full maxillofacial surgical planning (long-term)', 'Osteotomy, segment, guide planning (design stage, not implemented)'] }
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
          role: '기술 리드·메인 개발자로 C++/Qt 셸, Python 모듈, 공통 라이브러리의 전체 Custom App 아키텍처를 설계하고 end-to-end UI/UX, 알고리즘·엔진 통합, 평가·내보내기를 주도했습니다. 워크플로우에 들어가는 특징점 데이터를 위해 구강 스캔 특징점 주석 PoC 도구(PySide6·VTK)도 만들었습니다.',
          teamResult: '삼성서울병원 연구팀은 임상 워크플로우·특징점·평가 지표를 함께 정의하고 개발 빌드를 직접 검토합니다. AI 특징점 모델은 삼성서울병원 연구팀이 제공한 것이며, 저는 이를 앱에 통합했고 학습은 하지 않았습니다. DIGITRACK 협업 팀은 교합 엔진 구현·연구를 지원했습니다.',
          evidence: '특징점 입력, 다중 시점 교합, 접촉 가시화, RMSE·Gap·FRE 평가와 내보내기가 동작하는 개발 빌드 영상·화면과 연구진 직접 사용 피드백이 근거입니다.',
          limitation: '현재는 개발·시연 빌드의 연구진 검증 단계입니다. 병원 설치, 실제 수술 사용, 의료기기 상태, 임상 효능·정확도·안전성을 주장하지 않으며 화면 값도 성능 결과로 인용하지 않습니다.',
          collaboration: '삼성서울병원과 DIGITRACK의 장기 R&D로 디지털 교합에서 정상 교합 기반 하악 운동과 전체 구강악안면 수술계획으로 확장하는 방향을 검토하고 있습니다. 주석·모델 학습은 병원 연구팀이, 앱 통합은 제가 맡습니다.',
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
          role: 'As technical lead and primary developer, designed the complete Custom App architecture across the C++/Qt shell, Python modules, and shared library, and led the end-to-end UI/UX, algorithm and engine integration, and evaluation/export. Also built a proof-of-concept oral-scan landmark annotation tool (PySide6 and VTK) for the landmark data that feeds the workflow.',
          teamResult: 'Samsung Medical Center researchers jointly define the clinical workflow, landmarks, and evaluation metrics and directly review development builds. The AI landmark model was provided by the Samsung Medical Center research team; I integrated it into the app and did not train it. The DIGITRACK team supports occlusion-engine implementation and research.',
          evidence: 'A working development build demonstrates landmarking, multi-view occlusion, contact visualization, RMSE/Gap/FRE evaluation, and export, with direct researcher use and feedback.',
          limitation: 'The software is under researcher validation as a development and demonstration build. This case does not claim hospital installation, use in real surgery, medical-device status, or clinical efficacy, accuracy, or safety; displayed values are not performance outcomes.',
          collaboration: 'The long-term Samsung Medical Center and DIGITRACK R&D direction expands from digital occlusion toward normal-occlusion-based mandibular motion and complete oral and maxillofacial surgical planning. The hospital research team handles annotation and model training; I handle application integration.',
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
            result: ['3인 동시 VR 상담 세션', 'Quest 3·Galaxy XR 동작', '2026.07 전처리 도구 구축, 이후 유지보수'],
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
            result: ['Three-person live VR consultation', 'Runs on Quest 3 and Galaxy XR', 'Preprocessing tool built by 2026.07, then maintenance'],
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
          role: 'Unity 클라이언트 전체를 맡아 Photon 룸과 역할 배정, 모델 자세·분절·페이지 상태 동기화, 음성 채팅과 발화자 표시, DICOM 볼륨 로딩, 백엔드 연동을 구현했고, OpenXR·Android XR로 옮기는 이식까지 수행했습니다. 서버 쪽에서는 2024년 클라이언트용 FastAPI 파일 서버를 만들었고, 2025.12–2026.07에는 데이터 서버와 전처리 파이프라인(STL 메시 경량화, 상담 슬라이드의 이미지 변환)을 구축했습니다.',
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
          role: 'Owned the Unity client end to end: Photon rooms and role assignment, synchronization of model pose, segments, and page state, voice chat with speaker indication, DICOM volume loading, and backend integration, then carried out the port to OpenXR and Android XR. On the server side, built a FastAPI file server for the client in 2024, and from 2025.12 to 2026.07 a data server with a preprocessing pipeline (STL mesh decimation and conversion of consultation slides to images).',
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
            result: ['공개 앱 4개(저장소·테스트·릴리스)', 'multi-cli-work v1.90 (2026.12)', 'view-anything v0.27 (2026.12)']
          },
          points: ['마찰 → 요구사항 → 아키텍처', '수용 기준 → 테스트 → 릴리스 → 운영', '사람: 맥락·수용·릴리스 판단', 'AI: 구현 증폭']
        },
        en: {
          thesis: 'Problems I ran into, turned into products — AI amplifies the implementation',
          tags: ['Electron', 'React · TypeScript', 'Tauri · Rust', 'Node.js', 'Cloudflare', 'GitHub Actions'],
          brief: {
            problem: ['Recurring friction stayed as throwaway scripts'],
            did: ['Own requirements, architecture, acceptance', 'Tests, releases, and operations decisions', 'AI as implementation amplifier'],
            result: ['Four public apps: repos, tests, releases', 'multi-cli-work v1.90 (2026.12)', 'view-anything v0.27 (2026.12)']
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
          evidence: '공개 릴리스(2026.12.27 기준 multi-cli-work v1.90.0, view-anything v0.27.0, harness-manager v5.3.1)와 harness-manager·view-anything의 실제 화면(시연·합성 데이터), 공개 앱 4개의 저장소·테스트·릴리스(개인용 3개는 비공개 저장소라 링크 없음)를 근거로 삼고, 로컬 지식 시스템의 비공개 데이터는 배제합니다.',
          limitation: '로컬 지식 시스템의 원문·개인 데이터를 공개하지 않고 검증되지 않은 사용자·생산성 지표를 주장하지 않습니다.',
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
          evidence: 'Public releases (as of 2026-12-27: multi-cli-work v1.90.0, view-anything v0.27.0, harness-manager v5.3.1), screens with demo or synthetic data, together with the repositories, tests, and releases of the four public applications (the three private apps are in private repositories and not linked), provide public-safe evidence; private knowledge data is excluded.',
          limitation: 'Never expose private knowledge-system source data or claim unverified user or productivity metrics.',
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
  // Every project on one page. Rows with a slug link to their case page; the rest have no public page.
  var projectTable = [
    { period: '2023.07 –', slug: 'surgical-navigation', translations: { ko: { name: '구강악안면 수술 내비게이션', kind: '삼성서울병원 공동연구', role: '아키텍처 설계·주 개발', tech: '3D Slicer · 좌표 정합 · 광학 추적' }, en: { name: 'Maxillofacial surgical navigation', kind: 'Joint research with Samsung Medical Center', role: 'Architecture, main development', tech: '3D Slicer · registration · optical tracking' } } },
    { period: '2026.03 –', slug: 'digital-occlusion-workflow', translations: { ko: { name: '디지털 교합 워크플로우', kind: '삼성서울병원 공동연구', role: '기술 리드·메인 개발', tech: '3D Slicer · C++/Qt · PyBullet · SOFA' }, en: { name: 'Digital occlusion workflow', kind: 'Joint research with Samsung Medical Center', role: 'Technical lead, main development', tech: '3D Slicer · C++/Qt · PyBullet · SOFA' } } },
    { period: '2023.07 –', slug: 'life-careverse', translations: { ko: { name: 'OMFS VR 수술상담', kind: '삼성서울병원 공동연구', role: 'Unity 클라이언트 전체', tech: 'Unity · Photon · OpenXR · FastAPI' }, en: { name: 'OMFS VR surgical consultation', kind: 'Joint research with Samsung Medical Center', role: 'Entire Unity client', tech: 'Unity · Photon · OpenXR · FastAPI' } } },
    { period: '2024 – 2025', slug: 'surgical-navigation', translations: { ko: { name: 'HoloLens 2 수술 내비게이션', kind: '연구기관·병원 공동연구', role: '개발·팬텀 통합 시험', tech: 'OpenIGTLink · Unity · HoloLens 2' }, en: { name: 'HoloLens 2 surgical navigation', kind: 'Joint research with institutes and a hospital', role: 'Development, phantom integration tests', tech: 'OpenIGTLink · Unity · HoloLens 2' } } },
    { period: '2024.07 – 2026.08', translations: { ko: { name: 'rTMS 코일 내비게이션', kind: '의료 정부과제', role: '주도 개발', tech: '3D Slicer · ICP 정합 · 광학 추적' }, en: { name: 'rTMS coil navigation', kind: 'Government medical R&D', role: 'Led development', tech: '3D Slicer · ICP registration · optical tracking' } } },
    { period: '2024 – 2025', translations: { ko: { name: '저선량 C-Arm 3D 내비게이션', kind: '의료 정부과제', role: '기능 개선·실험 지원', tech: '도구 추적 · 3D 시각화' }, en: { name: 'Low-dose C-arm 3D navigation', kind: 'Government medical R&D', role: 'Feature work, experiment support', tech: 'Tool tracking · 3D visualisation' } } },
    { period: '2026.06 –', translations: { ko: { name: '표면유도 호흡추적', kind: '의료 정부과제', role: '센서 평가·추적 알고리즘', tech: '3D 센서 · 표면 정합' }, en: { name: 'Surface-guided breathing tracking', kind: 'Government medical R&D', role: 'Sensor evaluation, tracking algorithms', tech: '3D sensors · surface registration' } } },
    { period: '2023.02 –', translations: { ko: { name: '광학 추적 소프트웨어 (SKADI)', kind: '자사 제품', role: '앱·API 개발·유지보수', tech: 'C++ · Python · 캘리브레이션' }, en: { name: 'Optical tracking software (SKADI)', kind: 'Company product', role: 'App and API development, maintenance', tech: 'C++ · Python · calibration' } } },
    { period: '2025.11 –', translations: { ko: { name: '무인지게차 비전·센서·안전', kind: '사내', role: '적재 대상 인식·센서 통합·안전 초기 설계', tech: 'ToF·RGB · 분할 모델 · Isaac Sim' }, en: { name: 'Autonomous forklift vision, sensors, safety', kind: 'In-house', role: 'Load recognition, sensor integration, initial safety design', tech: 'ToF/RGB · segmentation · Isaac Sim' } } },
    { period: '2025.08 – 09', translations: { ko: { name: '드론 마커 추적 PoC', kind: '사내', role: '프로토타입 개발', tech: '모바일 앱 · 마커 추적' }, en: { name: 'Drone marker-tracking PoC', kind: 'In-house', role: 'Prototype development', tech: 'Mobile app · marker tracking' } } },
    { period: '2024.12 – 2025.01', translations: { ko: { name: '물류 로봇 관제 맵 에디터', kind: '사내', role: '개발', tech: 'Unity' }, en: { name: 'Map editor for logistics-robot control', kind: 'In-house', role: 'Development', tech: 'Unity' } } },
    { period: '2024', translations: { ko: { name: '로봇 디지털트윈', kind: '정부과제', role: '디지털트윈 개발', tech: 'Isaac Sim · ROS 2' }, en: { name: 'Robot digital twin', kind: 'Government R&D', role: 'Digital-twin development', tech: 'Isaac Sim · ROS 2' } } },
    { period: '2026 –', translations: { ko: { name: '사내 AI 개발 도구', kind: '사내', role: '구축·배포', tech: 'AI 코딩 에이전트 · Skill · MCP' }, en: { name: 'In-house AI development tools', kind: 'In-house', role: 'Build and rollout', tech: 'AI coding agents · Skills · MCP' } } },
    { period: '2021.12 – 2023.02', slug: 'mandibular-fracture', translations: { ko: { name: '하악골 골절 정복 최적화', kind: '석사 연구', role: '공동 제1저자', tech: 'Open3D · ICP · CLPSO' }, en: { name: 'Mandibular fracture reduction', kind: 'Master’s research', role: 'Joint first author', tech: 'Open3D · ICP · CLPSO' } } },
    { period: '2025.05 –', slug: 'ai-build-lab', translations: { ko: { name: 'AI Build Lab', kind: '개인', role: '기획·개발·릴리스', tech: 'Electron · Tauri · Cloudflare' }, en: { name: 'AI Build Lab', kind: 'Personal', role: 'Planning, development, releases', tech: 'Electron · Tauri · Cloudflare' } } }
  ];

  var news = [
    {"id":"blog-series-2026","eventDate":"2026-12-15","datePrecision":"day","evidence":{"path":"data/news-blog-sources.json","locator":"posts[0]"},"links":[{"href":"https://rafaam11.github.io/blog/","translations":{"ko":{"label":"블로그"},"en":{"label":"Blog (Korean)"}}}],"translations":{"ko":{"body":"블로그에 「수술 내비게이션을 위한 컴퓨터 비전」 연재를 시작했습니다.","post":"블로그에 「수술 내비게이션을 위한 컴퓨터 비전」 연재를 시작했습니다. 좌표계, 점 기반 강체 정합, 정합 오차, 표면 정합(ICP)을 차례로 다룹니다."},"en":{"body":"Started a blog series, “Computer Vision for Surgical Navigation” (in Korean).","post":"I started a blog series, “Computer Vision for Surgical Navigation” (in Korean). It covers coordinate frames, point-based rigid registration, registration error, and surface registration (ICP)."}}},
    {"id":"shanghai-field-trip-2018","eventDate":"2018-07-04","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M216"},"links":[],"translations":{"ko":{"body":"대학특성화사업(CK-1) 해외 현장탐방으로 중국 상하이의 CiROS 2018 국제로봇전시회를 참관하고 GM·Volkswagen·Lenovo 현장을 탐방했습니다.","post":"대학특성화사업(CK-1) 해외 현장탐방으로 중국 상하이를 다녀왔습니다. CiROS 2018 중국 국제로봇전시회를 참관했고, GM·Volkswagen·Lenovo 현장을 탐방했습니다.\n\nLenovo에서는 실험복을 입고 현장을 둘러봤습니다. 학부 시절 로봇 전시와 기업 현장을 한 번의 탐방에서 함께 볼 수 있었던 기회였습니다."},"en":{"body":"Joined the CK-1 overseas field trip to Shanghai: visited the CiROS 2018 China International Robot Show and toured GM, Volkswagen and Lenovo sites.","post":"Through the CK-1 university specialisation programme I joined an overseas field trip to Shanghai. We visited the CiROS 2018 China International Robot Show and toured GM, Volkswagen and Lenovo sites.\n\nAt Lenovo we walked the site in lab coats. As an undergraduate, it was a chance to see a robot exhibition and industrial sites on a single trip."}}},
    {"id":"club-mt-2018","eventDate":"2018-05-05","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M061"},"links":[],"translations":{"ko":{"body":"금오공대 발명동아리 거북선신화의 봄 MT에 참여했습니다.","post":"금오공대 발명동아리 거북선신화의 2018년 봄 MT에 참여했습니다. 손으로 쓴 팻말을 들고 길을 나섰고, 숙소 앞에서 동아리원들과 단체 사진을 남겼습니다."},"en":{"body":"Spring club trip with the Kumoh invention club, Geobukseon Sinhwa.","post":"I joined the 2018 spring trip of the Kumoh invention club, Geobukseon Sinhwa. We set off holding hand-written signs and took a group photo in front of the lodge."}}},
    {"id":"invention-club-camp-2018","eventDate":"2018-08","datePrecision":"month","evidence":{"path":"data/activity-media.json","locator":"M101"},"links":[],"translations":{"ko":{"body":"2018 kit 하계 발명&창의 캠프 운영에 참여해 중고등학생 참가자들의 활동을 도왔습니다.","post":"2018 kit 하계 발명&창의 캠프 운영에 참여해 중고등학생 참가자들의 활동을 도왔습니다. 책상에 둘러앉아 진행한 조별 활동을 돕고, 체육관 레크리에이션 시간에도 함께했습니다.\n\n이듬해에는 동아리 임원으로 같은 캠프를 운영했습니다."},"en":{"body":"Helped run the 2018 KIT summer invention and creativity camp for secondary-school participants.","post":"I helped run the 2018 KIT summer invention and creativity camp for secondary-school participants, supporting the table-based group activities and joining the recreation time in the gymnasium.\n\nThe following year I ran the same camp as a club officer."}}},
    {"id":"club-exhibition-2018","eventDate":"2018-10-11","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M056"},"links":[],"translations":{"ko":{"body":"거북선신화와 ECRC가 함께 연 교내 전시회에서 동아리 작품을 전시하고 부스를 운영했습니다.","post":"발명동아리 거북선신화와 ECRC가 함께 연 2018년 교내 전시회에서 동아리 작품을 전시하고 부스를 운영했습니다. 전시 테이블에 작품을 놓고, 부스에서 작품을 설명하며 하루를 보냈습니다."},"en":{"body":"Exhibited club projects and staffed the booth at the joint on-campus exhibition of Geobukseon Sinhwa and ECRC.","post":"At the 2018 joint on-campus exhibition of the invention club Geobukseon Sinhwa and ECRC, I exhibited club projects and staffed the booth, explaining the projects laid out on the exhibition table."}}},
    {"id":"club-mt-2019","eventDate":"2019-05-04","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M062"},"links":[],"translations":{"ko":{"body":"발명동아리 거북선신화의 2019년 봄 MT에 참여했습니다.","post":"발명동아리 거북선신화의 2019년 봄 MT에 참여했습니다. 올해도 팻말을 들고 길을 나섰고, 저녁에는 숙소 야외 테이블에 모여 시간을 보냈습니다."},"en":{"body":"Spring club trip 2019 with the invention club Geobukseon Sinhwa.","post":"I joined the 2019 spring trip of the invention club Geobukseon Sinhwa. Once again we set off with signs, and in the evening we gathered at the outdoor tables of the lodge."}}},
    {"id":"invention-club-camp-2019","eventDate":"2019-07-30","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M122"},"links":[],"translations":{"ko":{"body":"2019 kit 하계 발명&창의 캠프를 동아리 임원으로 운영했습니다.","post":"2019 kit 하계 발명&창의 캠프를 발명동아리 거북선신화 임원으로 운영했습니다. 전년에는 운영을 돕는 역할이었고, 이번에는 운영진으로 체육관 프로그램과 무대에 오른 조별 순서를 함께 꾸렸습니다."},"en":{"body":"Ran the 2019 KIT summer invention and creativity camp as a club officer.","post":"I ran the 2019 KIT summer invention and creativity camp as an officer of the invention club Geobukseon Sinhwa. The year before I had helped out; this time I was on the staff, running the gymnasium sessions and the team segments on stage."}}},
    {"id":"tmu-summer-school-2019","eventDate":"2019-07","datePrecision":"month","evidence":{"path":"data/activity-media.json","locator":"M189"},"links":[],"translations":{"ko":{"body":"도쿄도립대학 TMU Japanese Summer School에 참가해 일본어 수업과 문화 프로그램을 수료했습니다.","post":"도쿄도립대학 TMU Japanese Summer School에 참가해 일본어 수업과 문화 프로그램을 수료했습니다. 서예 수업처럼 직접 해 보는 문화 수업도 있었고, 수료증을 받아 돌아왔습니다.\n\n이후 2021년에 JLPT N2를 취득했습니다."},"en":{"body":"Attended the TMU Japanese Summer School at Tokyo Metropolitan University, completing language classes and cultural programmes.","post":"I attended the TMU Japanese Summer School at Tokyo Metropolitan University and completed its language classes and cultural programme, including a hands-on calligraphy class, and came home with a completion certificate.\n\nI went on to pass JLPT N2 in 2021."}}},
    {"id":"printing-contest-2019","eventDate":"2019-09-28","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M021"},"links":[],"translations":{"ko":{"body":"교내 3D 프린팅 경진대회에 참가했습니다.","post":"2019년 9월 교내 3D 프린팅 경진대회에 참가했습니다. 이듬해 4족 보행 로봇을 만들 때도 링크 부품을 3D 프린터로 뽑아 썼습니다."},"en":{"body":"Took part in an on-campus 3D printing contest.","post":"In September 2019 I took part in an on-campus 3D printing contest. The following year, 3D printing was also how I produced the linkage parts of my quadruped robot."}}},
    {"id":"invention-club-general-meeting-2019","eventDate":"2019-10-06","datePrecision":"day","evidence":{"path":"data/public-cv.json","locator":"education[1].notes: 발명동아리 부회장 (2019)"},"links":[{"route":"cv/","translations":{"ko":{"label":"학력과 연구"},"en":{"label":"Education & research"}}}],"translations":{"ko":{"body":"발명동아리 거북선신화 29대 정기총회에서 부회장으로 선출되었습니다.","post":"발명동아리 거북선신화 29대 정기총회에서 부회장으로 선출되었습니다. 강당에서 열린 총회에서 신임 임원들과 함께 무대 앞에 섰습니다.\n\n동아리 활동을 하며 특허 출원과 발명대회 수상을 여러 차례 경험했고, 동아리는 교육기부 우수동아리로 지정되었습니다."},"en":{"body":"Elected vice-president of the invention club Geobukseon Sinhwa at its 29th general meeting.","post":"I was elected vice-president of the invention club Geobukseon Sinhwa at its 29th general meeting, standing in front of the stage in the auditorium with the newly elected officers.\n\nThrough the club I filed several patent applications and won invention-contest awards, and the club was designated an outstanding education-donation club."}}},
    {"id":"quadruped-build-start-2020","eventDate":"2020-04","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[1].notes: 5절 링크 기반 4족 보행 로봇 설계·제작 (2020.04 - 2021.01)"},"links":[],"translations":{"ko":{"body":"5절 링크 구조의 4족 보행 로봇 제작을 시작했습니다. 링크 설계와 3D 프린팅 부품부터 만들었습니다.","post":"5절 링크 구조의 4족 보행 로봇 제작을 시작했습니다. 종이에 다리 링크를 손으로 스케치하는 데서 출발해, 링크 부품을 3D 프린터로 뽑고 아두이노를 올린 첫 보행 시제품까지 만들었습니다.\n\n기구 설계, 기구학 모델링, 제어 구현을 직접 맡은 프로젝트로, 2021년 1월까지 이어졌습니다."},"en":{"body":"Started building a four-legged walking robot with five-bar linkage legs, beginning with the linkage design and 3D-printed parts.","post":"I started building a four-legged walking robot with five-bar linkage legs. It began with a hand sketch of the leg linkage on paper, then 3D-printed linkage parts, and led to a first walking prototype with an Arduino board.\n\nI owned the mechanism design, kinematic modelling and control implementation, and the project ran until January 2021."}}},
    {"id":"unist-internship-2020","eventDate":"2020-07","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[1].notes: DGIST·UNIST 방학 학부연구프로그램 수료"},"links":[{"route":"cv/","translations":{"ko":{"label":"학력과 연구"},"en":{"label":"Education & research"}}}],"translations":{"ko":{"body":"UNIST 방학 학부연구 프로그램에서 인턴 연구를 했습니다.","post":"2020년 여름 UNIST 방학 학부연구 프로그램에서 인턴 연구를 하고 프로그램을 수료했습니다. DGIST 겨울방학 연구인턴과 함께, 학부 시절 두 번의 방학 연구 경험 중 하나입니다."},"en":{"body":"Spent the summer as an undergraduate research intern at UNIST.","post":"In summer 2020 I did undergraduate research as an intern in the UNIST vacation research programme and completed it. Together with a winter internship at DGIST, it was one of two vacation research placements during my undergraduate years."}}},
    {"id":"dgist-first-visit-2020","eventDate":"2020-10-23","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M125"},"links":[],"translations":{"ko":{"body":"DGIST 캠퍼스를 처음 방문했습니다.","post":"2020년 10월 DGIST 캠퍼스를 처음 방문했습니다. 정문 조형물과 캠퍼스, 로봇공학전공 건물 입구를 둘러봤습니다.\n\n이 방문 뒤 2021년 겨울방학에 로봇공학전공 모션컨트롤연구실에서 연구인턴을 했고, 같은 해 3월 DGIST 석사과정을 시작했습니다."},"en":{"body":"First visit to the DGIST campus.","post":"In October 2020 I visited the DGIST campus for the first time, looking around the main landmark sign, the campus and the entrance of the Robotics Engineering building.\n\nAfter this visit I did a winter research internship at the Motion Control Lab in Robotics Engineering, and started my M.S. at DGIST in March 2021."}}},
    {"id":"motion-control-internship-2021","eventDate":"2021-02","datePrecision":"month","evidence":{"path":"data/activity-media.json","locator":"M001"},"links":[],"translations":{"ko":{"body":"DGIST 로봇공학전공 모션컨트롤연구실에서 겨울방학 연구인턴을 수료했습니다.","post":"DGIST 로봇공학전공 모션컨트롤연구실에서 겨울방학 연구인턴을 마치고 수료증을 받았습니다. 한 달 뒤인 2021년 3월, DGIST 로봇및기계전자공학 석사과정을 시작했습니다."},"en":{"body":"Completed a winter research internship at the Motion Control Lab, Department of Robotics Engineering, DGIST.","post":"I completed a winter research internship at the Motion Control Lab, Department of Robotics Engineering, DGIST, and received the certificate. A month later, in March 2021, I started the M.S. programme in Robotics and Mechatronics Engineering at DGIST."}}},
    {"id":"ar-measure-prototype-2021","eventDate":"2021-05","datePrecision":"month","evidence":{"path":"data/activity-media.json","locator":"M166"},"links":[],"translations":{"ko":{"body":"스마트폰에서 Vuforia 마커를 인식해 두 마커 사이 거리와 각도를 재는 AR 측정 프로토타입을 만들고 캘리퍼스 측정값과 비교했습니다.","post":"스마트폰에서 Vuforia 마커를 인식해 두 마커 사이의 거리와 각도를 재는 AR 측정 프로토타입을 만들었습니다. 삼각대와 마커로 실험 공간을 꾸리고, 같은 두 마커 사이를 캘리퍼스로 재서 앱의 측정값과 비교했습니다.\n\n카메라가 인식한 마커 위치를 실측값과 직접 대조해 본 초기 실험이었습니다."},"en":{"body":"Built a smartphone AR prototype that recognises Vuforia markers to measure the distance and angle between two markers, checked against caliper readings.","post":"I built a smartphone AR prototype that recognises Vuforia markers and measures the distance and angle between two of them. I set up an experiment space with tripods and markers, and measured the same pair of markers with a caliper to compare against the app.\n\nIt was an early experiment in checking camera-recognised marker positions directly against physical measurements."}}},
    {"id":"science-expo-booth-2021","eventDate":"2021-12-23","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M007"},"links":[],"translations":{"ko":{"body":"2021 대한민국과학기술대전에서 연구실 부스를 운영하며 AR·VR 수술 내비게이션 연구를 소개했습니다.","post":"2021 대한민국과학기술대전에서 연구실 부스를 운영하며 AR·VR 수술 내비게이션 연구를 소개했습니다. 포스터와 장비, 모형을 놓은 부스에서 연구를 설명했고, 석사과정 첫 해를 마무리하는 연말의 일이었습니다."},"en":{"body":"Staffed the lab booth at the 2021 Korea Science and Technology Exhibition, presenting AR and VR surgical-navigation research.","post":"I staffed the lab booth at the 2021 Korea Science and Technology Exhibition, presenting AR and VR surgical-navigation research. At a booth set with posters, equipment and models, I explained the work at the end of my first year in the M.S. programme."}}},
    {"id":"mini-md-workshop-2022","eventDate":"2022-06-04","datePrecision":"day","evidence":{"path":"data/activity-media.json","locator":"M128"},"links":[],"translations":{"ko":{"body":"대한의료로봇학회 제10차 Mini-MD 워크숍에 참가했습니다.","post":"대한의료로봇학회 제10차 Mini-MD 워크숍에 참가했습니다. 같은 해 11월에는 이 학회의 제13차 학술대회에서 가상 턱뼈 모델 재구성 연구를 제1저자로 구두 발표했습니다."},"en":{"body":"Attended the 10th Mini-MD workshop of the Korean Society of Medical Robotics.","post":"I attended the 10th Mini-MD workshop of the Korean Society of Medical Robotics. In November that year I gave an oral presentation, as first author, on virtual jawbone model reconstruction at the society's 13th conference."}}},
    {"id":"bus-info-v0-6-0","eventDate":"2026-07-17","datePrecision":"day","evidence":{"path":"data/news-software-sources.json","locator":"rafaam11/public-transportation-info v0.6.0","dateSource":"https://github.com/rafaam11/public-transportation-info/releases/tag/v0.6.0"},"links":[{"href":"https://github.com/rafaam11/public-transportation-info/releases/tag/v0.6.0","translations":{"ko":{"label":"릴리스"},"en":{"label":"Release"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"직접 필요한 대중교통 정보를 다루는 대구 버스 정보 앱 v0.6.0을 공개했습니다.","post":"직접 필요한 대중교통 정보를 다루는 대구 버스 정보 앱 v0.6.0을 공개했습니다. 개인 소프트웨어 프로젝트로, 문제 정의와 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 맡고 AI는 구현을 증폭하는 도구로 썼습니다.\n\n직접 겪은 불편을 테스트와 릴리스가 있는 도구로 바꾸는 AI Build Lab 작업 중 하나입니다."},"en":{"body":"Released v0.6.0 of the Daegu bus-information app, a personal software project for public-transport information.","post":"I released v0.6.0 of a Daegu bus-information app, a personal project built around public-transport information I need myself. I owned the problem framing, requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nIt is one of my AI Build Lab projects that turn a friction I face into a tool with tests and releases."}}},
    {"id":"view-anything-v0-1-0","eventDate":"2026-10-26","datePrecision":"day","evidence":{"path":"data/news-software-sources.json","locator":"rafaam11/view-anything v0.1.0","dateSource":"https://github.com/rafaam11/view-anything/releases/tag/v0.1.0"},"links":[{"href":"https://github.com/rafaam11/view-anything/releases/tag/v0.1.0","translations":{"ko":{"label":"릴리스"},"en":{"label":"Release"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"view-anything의 첫 릴리스 v0.1.0을 공개했습니다. 탐색기에서 더블클릭으로 바로 여는 가벼운 Markdown 뷰어로 시작했습니다.","post":"탐색기에서 .md 파일을 더블클릭하면 바로 열리는 Markdown 뷰어 view-anything의 첫 릴리스 v0.1.0을 Windows·Linux용으로 공개했습니다. Tauri 2로 만들었고, 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 텍스트·PDF·이미지·데이터 파일과 STEP·STL 같은 3D 모델, PCD·LAS 포인트클라우드까지 여는 뷰어로 넓히고, 두 점군을 강체 ICP로 정합하며 대응률과 RMSE를 표시하도록 발전시켰습니다."},"en":{"body":"Published the first release of view-anything, v0.1.0: a lightweight Markdown viewer that opens with a double-click in the file explorer.","post":"I published view-anything v0.1.0 for Windows and Linux, the first release of a lightweight Markdown viewer that opens .md files straight from a double-click in the file explorer. It is built with Tauri 2; I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions widened it to text, PDF, image and data files, 3D models such as STEP and STL, and PCD or LAS point clouds, and added rigid ICP registration between two point clouds with the correspondence rate and RMSE displayed."}}},
    {"id":"multi-cli-work-v1-0-0","eventDate":"2026-07-12","datePrecision":"day","evidence":{"path":"data/news-software-sources.json","locator":"rafaam11/multi-cli-work v1.0.0","dateSource":"https://github.com/rafaam11/multi-cli-work/releases/tag/v1.0.0"},"links":[{"href":"https://github.com/rafaam11/multi-cli-work/releases/tag/v1.0.0","translations":{"ko":{"label":"릴리스"},"en":{"label":"Release"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"multi-cli-work v1.0.0의 첫 Windows 설치형 릴리스를 공개했습니다. CLI 세션을 프로젝트별로 묶어 다루는 데스크톱 앱입니다.","post":"CLI 세션을 프로젝트별로 묶어 다루는 데스크톱 앱 multi-cli-work의 첫 Windows 설치형 릴리스 v1.0.0을 공개했습니다. 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 한 프로젝트 화면에서 PowerShell·Claude Code·Codex 같은 세션을 열고 git 상태와 워크트리를 함께 보도록 발전시켰습니다."},"en":{"body":"Published the first installable Windows release of multi-cli-work, v1.0.0: a desktop application for grouping CLI sessions by project.","post":"I published multi-cli-work v1.0.0, the first installable Windows release of a desktop app for grouping CLI sessions by project. I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions let me open sessions such as PowerShell, Claude Code and Codex from one project screen, alongside its git status and worktrees."}}},
    {"id":"harness-manager-v0-2-0","eventDate":"2026-06-19","datePrecision":"day","evidence":{"path":"data/news-software-sources.json","locator":"rafaam11/harness-manager v0.2.0","dateSource":"https://github.com/rafaam11/harness-manager/releases/tag/v0.2.0"},"links":[{"href":"https://github.com/rafaam11/harness-manager/releases/tag/v0.2.0","translations":{"ko":{"label":"릴리스"},"en":{"label":"Release"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"harness-manager의 첫 Windows 설치형 릴리스 v0.2.0을 공개했습니다. Claude Code의 작업 흔적과 스킬·MCP·플러그인 설정을 한 화면에서 살피는 데스크톱 앱입니다.","post":"Claude Code의 최근 프로젝트·계획·세션 흔적을 모아 보고 스킬·에이전트·MCP·플러그인 목록과 설정을 다루는 데스크톱 앱 harness-manager의 첫 Windows 설치형 릴리스 v0.2.0을 공개했습니다. 요구사항, 아키텍처, 수용 기준, 릴리스 판단은 제가 소유하고 AI로 구현을 증폭했습니다.\n\n이후 버전에서는 Claude Code와 Codex의 전역 환경을 함께 구성·검증하도록 넓혀, 공통 스킬·지침과 CLI별 설정을 검토한 뒤 적용하고 비공개 GitHub 저장소로 동기화하며 변경 기록에서 복원하도록 발전시켰습니다."},"en":{"body":"Published the first installable Windows release of harness-manager, v0.2.0: a desktop app for reviewing Claude Code work history and its skill, MCP, and plugin settings in one place.","post":"I published harness-manager v0.2.0, the first installable Windows release of a desktop app that gathers recent Claude Code projects, plans and sessions and lists skills, agents, MCP servers and plugins with their settings. I owned the requirements, architecture, acceptance criteria and release decisions, and used AI to amplify the implementation.\n\nLater versions widened it to configure and verify Claude Code and Codex global environments together: shared skills, instructions and per-CLI settings are reviewed before they are applied, synced through a private GitHub repository, and restorable from the change history."}}},
    {"id":"surface-guidance-research-2026","eventDate":"2026-06","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projectTable: surface-guided breathing tracking, 2026.06"},"links":[{"route":"projects/","translations":{"ko":{"label":"전체 프로젝트"},"en":{"label":"All projects"}}}],"translations":{"ko":{"body":"방사선치료용 3차원 표면유도 호흡추적 연구를 시작했습니다."},"en":{"body":"Started 3D surface-guided respiratory tracking research for radiotherapy."}}},
    {"id":"omfs-vr-poster-2026","eventDate":"2026-04-03","datePrecision":"day","evidence":{"path":"data/public-cv.json","locator":"publications: OMFS VR Consultation App","dateSource":"https://kasne.or.kr/board/contents/article/274393","dateSourceNote":"Society conference announcement reproduced by the Korean Academic Society of Nursing Education: 2026-04-03."},"links":[{"route":"projects/life-careverse/","translations":{"ko":{"label":"OMFS VR 연구"},"en":{"label":"OMFS VR project"}}}],"translations":{"ko":{"body":"OMFS VR 상담 플랫폼 연구가 2026 의료메타버스학회 춘계 학술대회 포스터로 발표되었습니다. 공동저자로 참여했습니다.","post":"OMFS VR 상담 플랫폼 연구가 2026 의료메타버스학회 춘계 학술대회에서 포스터로 발표되었고, 저는 공동저자로 참여했습니다. 의료진과 환자가 같은 VR 상담실에서 하나의 3D 악골 모델과 수술계획을 보는 앱으로, 저는 Unity 클라이언트 전체를 맡았습니다.\n\n환자 데모와 설문조사는 연구팀이 함께 진행하고 있습니다."},"en":{"body":"The OMFS VR consultation-platform study was presented as a poster at the 2026 Spring Conference of the Korean Society of Medical Metaverse. I contributed as a co-author.","post":"The OMFS VR consultation-platform study was presented as a poster at the 2026 Spring Conference of the Korean Society of Medical Metaverse, with me as a co-author. In the app, clinicians and a patient view one 3D jaw model and surgical plan in the same VR consultation room; I built the entire Unity client.\n\nThe patient demonstration and survey are still under way as research-team work."}}},
    {"id":"digital-occlusion-redesign-2026","eventDate":"2026-03","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"digital-occlusion-workflow: period"},"links":[{"route":"projects/digital-occlusion-workflow/","translations":{"ko":{"label":"디지털 교합 워크플로우"},"en":{"label":"Digital occlusion workflow"}}}],"translations":{"ko":{"body":"삼성서울병원 연구진과 디지털 교합 애플리케이션의 구조와 워크플로우 재설계를 시작했습니다. 특징점·교합·평가를 한 앱으로 연결하며 연구진 검증을 진행하고 있습니다.","post":"삼성서울병원 연구진과 디지털 교합 애플리케이션의 구조와 워크플로우 재설계를 시작했습니다. 분리돼 있던 특징점·교합·평가 기능을 한 앱으로 잇는 작업으로, 저는 기술 리드이자 메인 개발자로 Custom App 아키텍처와 end-to-end UI/UX, 엔진 통합, 평가·내보내기를 맡고 있습니다.\n\n지금은 연구진이 개발 빌드를 직접 써 보며 검증하는 단계입니다."},"en":{"body":"Began redesigning the digital-occlusion application architecture and workflow with Samsung Medical Center researchers, connecting landmarks, occlusion, and evaluation in one application. Researcher validation is ongoing.","post":"I began redesigning the digital-occlusion application architecture and workflow with Samsung Medical Center researchers, connecting previously separate landmark, occlusion and evaluation functions in one application. As technical lead and primary developer I own the Custom App architecture, end-to-end UI/UX, engine integration, and evaluation and export.\n\nResearchers are now validating it by using development builds directly."}}},
    {"id":"forklift-development-start-2025","eventDate":"2025-11","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projectTable: autonomous forklift, 2025.11"},"links":[{"route":"projects/","translations":{"ko":{"label":"전체 프로젝트"},"en":{"label":"All projects"}}}],"translations":{"ko":{"body":"무인지게차의 비전·센서 통합 소프트웨어 개발을 시작했습니다.","post":"무인지게차의 비전·센서 통합 소프트웨어 개발을 시작했습니다. 수술 내비게이션에서 다뤄 온 좌표 정합을 로봇 센서로 넓히는 일입니다."},"en":{"body":"Began developing vision and sensor-integration software for an autonomous forklift.","post":"I began developing vision and sensor-integration software for an autonomous forklift. It extends the coordinate registration I had worked on in surgical navigation to robot sensors."}}},
    {"id":"server-client-study-public-2025","eventDate":"2025-04-26","datePrecision":"day","evidence":{"path":"data/news-repository-sources.json","locator":"rafaam11/server-client-study","dateSource":"https://github.com/rafaam11/server-client-study"},"links":[{"href":"https://github.com/rafaam11/server-client-study","translations":{"ko":{"label":"공개 저장소"},"en":{"label":"Public repository"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"서버·클라이언트 구조를 학습하고 기록하는 공개 저장소를 만들었습니다.","post":"서버·클라이언트 구조를 공부하며 정리한 내용을 공개 저장소로 만들었습니다. 배운 것을 코드와 기록으로 남겨 두는 개인 학습 저장소입니다."},"en":{"body":"Published a repository documenting server-client architecture study.","post":"I published a repository documenting my study of server-client architecture, a personal place to keep what I learned as code and notes."}}},
    {"id":"lightglue-experiment-public-2025","eventDate":"2025-04-14","datePrecision":"day","evidence":{"path":"data/news-repository-sources.json","locator":"rafaam11/FeatureMatch_LightGlue","dateSource":"https://github.com/rafaam11/FeatureMatch_LightGlue"},"links":[{"href":"https://github.com/rafaam11/FeatureMatch_LightGlue","translations":{"ko":{"label":"공개 저장소"},"en":{"label":"Public repository"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"LightGlue를 활용한 특징점 매칭 실험 코드를 공개 저장소로 정리했습니다.","post":"LightGlue를 활용한 특징점 매칭 실험 코드를 공개 저장소로 정리했습니다. 컴퓨터비전 기법을 직접 돌려 보고 코드로 남겨 두는 개인 실험입니다."},"en":{"body":"Published a repository for feature-matching experiments with LightGlue.","post":"I published a repository for feature-matching experiments with LightGlue, a personal experiment in running a computer-vision method myself and keeping the code."}}},
    {"id":"samurai-yolo-experiment-public-2025","eventDate":"2025-04-14","datePrecision":"day","evidence":{"path":"data/news-repository-sources.json","locator":"rafaam11/samurai_test","dateSource":"https://github.com/rafaam11/samurai_test"},"links":[{"href":"https://github.com/rafaam11/samurai_test","translations":{"ko":{"label":"공개 저장소"},"en":{"label":"Public repository"}}},{"route":"projects/ai-build-lab/","translations":{"ko":{"label":"AI Build Lab"},"en":{"label":"AI Build Lab"}}}],"translations":{"ko":{"body":"SAMURAI와 YOLOv11을 활용한 객체 추적 실험 저장소를 공개했습니다.","post":"SAMURAI와 YOLOv11을 활용한 객체 추적 실험 저장소를 공개했습니다. 같은 날 LightGlue 특징점 매칭 실험도 공개 저장소로 함께 정리했습니다."},"en":{"body":"Published a repository for object-tracking experiments with SAMURAI and YOLOv11.","post":"I published a repository for object-tracking experiments with SAMURAI and YOLOv11. The same day I also published my LightGlue feature-matching experiments."}}},
    {"id":"tracking-patent-applications-2024","eventDate":"2024-12","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[0:2].filed: 2024.12"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허 목록"},"en":{"label":"Patent list"}}}],"translations":{"ko":{"body":"수술도구의 실시간 3차원 위치추적을 위한 좌표계 정합 방법과 위치 추적 장치·방법에 관한 특허 2건이 출원되었습니다.","post":"수술도구의 실시간 3차원 위치추적을 위한 좌표계 정합 방법, 그리고 위치 추적 장치 및 방법에 관한 특허 2건이 출원되었습니다. 디지트랙에서 광학식 3차원 위치추적과 좌표계 변환을 다루며 참여한 업무 특허입니다.\n\n두 건 모두 수술 내비게이션에서 다뤄 온 추적·정합 문제와 맞닿아 있습니다."},"en":{"body":"Two patent applications were filed: coordinate-frame registration for real-time 3D tracking of surgical instruments, and a position-tracking device and method.","post":"Two patent applications were filed: a coordinate-frame registration method for real-time 3D tracking of surgical instruments, and a position-tracking device and method. Both are work patents from my time at DIGITRACK on optical 3D tracking and coordinate transformation.\n\nBoth touch the tracking and registration problems I work on in surgical navigation."}}},
    {"id":"stereo-camera-patent-application-2024","eventDate":"2024-09","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[2].filed: 2024.09"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허 목록"},"en":{"label":"Patent list"}}}],"translations":{"ko":{"body":"2축 회전 방식의 스테레오 카메라 구동 장치 및 방법에 관한 특허가 출원되었습니다.","post":"2축 회전 방식의 스테레오 카메라 구동 장치 및 방법에 관한 특허가 출원되었습니다. 디지트랙에서 광학식 3차원 위치추적을 다루며 참여한 업무 특허입니다."},"en":{"body":"A patent application was filed for a two-axis rotating stereo-camera actuation device and method.","post":"A patent application was filed for a two-axis rotating stereo-camera actuation device and method, a work patent from my time at DIGITRACK on optical 3D tracking."}}},
    {"id":"rtms-navigation-development-2024","eventDate":"2024-07","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projectTable: rTMS coil navigation, 2024.07"},"links":[{"route":"projects/","translations":{"ko":{"label":"전체 프로젝트"},"en":{"label":"All projects"}}}],"translations":{"ko":{"body":"rTMS 코일 내비게이션 개발에 참여했습니다.","post":"rTMS 코일 내비게이션 개발에 참여했습니다. 이후 3D Slicer 기반 화면 흐름과 랜드마크·ICP 정합의 주 개발을 맡았습니다."},"en":{"body":"Joined the development of rTMS coil navigation.","post":"I joined the development of rTMS coil navigation, and later led the 3D Slicer workflow and the landmark and ICP registration."}}},
    {"id":"mandibular-paper-2024","eventDate":"2024-02-08","datePrecision":"day","evidence":{"path":"data/public-cv.json","locator":"publications: A Proof of Concept","dateSource":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11574221/","dateSourceNote":"Journal record: 2024 Feb 8;37(3):1151–1159."},"links":[{"href":"https://link.springer.com/article/10.1007/s10278-024-01014-z","translations":{"ko":{"label":"논문"},"en":{"label":"Paper"}}},{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"연구 사례"},"en":{"label":"Research project"}}}],"translations":{"ko":{"body":"치아 교합 기반 하악골 골절 정복 최적화 연구가 Journal of Imaging Informatics in Medicine에 게재되었습니다. 공동 제1저자로 참여했습니다.","post":"치아 교합 기반 하악골 골절 정복 최적화 연구가 Journal of Imaging Informatics in Medicine(SCIE, Q1)에 게재되었습니다. 저는 공동 제1저자로 참여했습니다.\n\n교합 관계를 재현 가능한 정복 표적으로 정의하고, 특징 설계와 최적화, 시뮬레이터, 실험·분석, 논문으로 이어지는 연구 파이프라인을 공동으로 리드했습니다. DGIST 석사 연구가 동료심사 논문으로 정리된 결과입니다."},"en":{"body":"Our study of dental-occlusion-based mandibular fracture reduction was published in the Journal of Imaging Informatics in Medicine. I contributed as a joint first author.","post":"Our study of dental-occlusion-based mandibular fracture reduction was published in the Journal of Imaging Informatics in Medicine (SCIE, Q1), with me as a joint first author.\n\nWe defined occlusion as a reproducible reduction target, and I co-led the research pipeline from feature design and optimisation through the simulator, experiments and analysis to the paper. It brought my DGIST master's research to a peer-reviewed publication."}}},
    {"id":"haptic-occlusion-poster-award-2024","eventDate":"2024","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"publications[2] and awards[0]: 2024 haptic occlusion poster and Best Poster Award"},"links":[{"route":"cv/","translations":{"ko":{"label":"논문·학회 발표와 수상"},"en":{"label":"Publications, presentations & awards"}}}],"translations":{"ko":{"body":"햅틱 장치를 활용한 양악수술 최종 교합 설정 연구가 의료메타버스학회 춘계 학술대회 포스터로 발표되어 우수포스터상을 받았습니다. 공동저자로 참여했습니다.","post":"햅틱 장치를 활용한 양악수술 최종 교합 설정 연구가 2024 의료메타버스학회 춘계 학술대회에서 포스터로 발표되어 우수포스터상을 받았습니다. 저는 공동저자로 참여했습니다.\n\n수상은 연구팀의 결과이며, 이 주제는 이후 디지털 교합 워크플로우 작업과 같은 흐름에 있습니다."},"en":{"body":"The study on setting final dental occlusion with a haptic device was presented as a poster at the Korean Society of Medical Metaverse Spring Conference and received a Best Poster Award. I contributed as a co-author.","post":"The study on setting final dental occlusion with a haptic device in orthognathic surgery was presented as a poster at the 2024 Spring Conference of the Korean Society of Medical Metaverse and received a Best Poster Award. I contributed as a co-author.\n\nThe award belongs to the research team, and the topic sits in the same line of work as my later digital-occlusion workflow."}}},
    {"id":"smcnavi-development-2023","eventDate":"2023-07","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projects: surgical-navigation.period, 2023.07"},"links":[{"route":"projects/surgical-navigation/","translations":{"ko":{"label":"SMCNavi 연구"},"en":{"label":"SMCNavi project"}}}],"translations":{"ko":{"body":"SMCNavi로 이어진 수술내비게이션 소프트웨어 개발을 시작했습니다. 의료영상·광학 추적·HoloLens를 연결하는 연구 프로토타입을 다룹니다.","post":"SMCNavi로 이어진 수술내비게이션 소프트웨어 개발을 시작했습니다. SMCNavi는 디지트랙이 삼성서울병원과 연구 협력으로 개발하는 3D Slicer 기반 연구 프로토타입으로, 의료영상·광학 추적·HoloLens를 연결합니다.\n\n저는 전체 소프트웨어 아키텍처와 정합·캘리브레이션·HoloLens 통합의 주 구현을 맡았고, 임상 워크플로와 수용 기준은 병원 연구팀과 함께 검토했습니다."},"en":{"body":"Began developing the surgical-navigation software that led to SMCNavi, working on a research prototype connecting medical images, optical tracking, and HoloLens.","post":"I began developing the surgical-navigation software that led to SMCNavi, built by DIGITRACK in research collaboration with Samsung Medical Center: a 3D Slicer-based research prototype connecting medical images, optical tracking and HoloLens.\n\nI owned the overall software architecture and the main implementation of registration, calibration and HoloLens integration, while clinical workflow and acceptance criteria were reviewed together with the hospital research team."}}},
    {"id":"omfs-vr-development-2023","eventDate":"2023-07","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projects: life-careverse.period, 2023.07"},"links":[{"route":"projects/life-careverse/","translations":{"ko":{"label":"OMFS VR 연구"},"en":{"label":"OMFS VR project"}}}],"translations":{"ko":{"body":"의사와 환자가 하나의 VR 상담 공간에서 3D 턱뼈 모델과 수술계획을 함께 보는 OMFS VR 애플리케이션 개발을 시작했습니다.","post":"의사와 환자가 하나의 VR 상담 공간에서 3D 턱뼈 모델과 수술계획을 함께 보는 OMFS VR 애플리케이션 개발을 시작했습니다. 저는 Unity 클라이언트 전체를 맡아 3인 세션의 역할 배정, 모델 자세·분절 상태 동기화, 음성 채팅, DICOM 볼륨 로딩을 구현했습니다.\n\n이후 OpenXR 기반으로 옮겨 Meta Quest 3와 Galaxy XR에서 동작하게 했습니다."},"en":{"body":"Began developing the OMFS VR application, where clinicians and a patient share a 3D jaw model and surgical plan in one virtual consultation room.","post":"I began developing the OMFS VR application, where clinicians and a patient share a 3D jaw model and surgical plan in one virtual consultation room. I built the entire Unity client: role assignment for three-person sessions, model pose and segment synchronisation, voice chat and DICOM volume loading.\n\nLater I moved it to OpenXR so that it runs on Meta Quest 3 and Galaxy XR."}}},
    {"id":"digitrack-researcher-2023","eventDate":"2023-02","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"experience[0].period: 2023.02 - Present"},"links":[{"route":"cv/","translations":{"ko":{"label":"경력"},"en":{"label":"Experience"}}}],"translations":{"ko":{"body":"디지트랙에 소프트웨어 개발 연구원으로 합류했습니다. 의료영상·수술내비게이션과 3차원 위치추적 소프트웨어를 개발합니다.","post":"디지트랙에 소프트웨어 개발 연구원으로 합류했습니다. DGIST 연구실 기술을 기반으로 창업한 광학식 3차원 위치추적·수술내비게이션 기업에서 의료영상, 수술내비게이션, 3차원 위치추적 소프트웨어를 개발합니다.\n\n2023년부터 삼성서울병원 구강악안면외과와 공동 R&D를 수행하고 있습니다."},"en":{"body":"Joined DIGITRACK as a researcher in software development, working on medical imaging, surgical navigation, and 3D tracking software.","post":"I joined DIGITRACK as a researcher in software development. At this DGIST spin-off in optical 3D tracking and surgical navigation, I develop medical imaging, surgical navigation and 3D tracking software.\n\nSince 2023 I have carried out collaborative R&D with the oral and maxillofacial surgery department of Samsung Medical Center."}}},
    {"id":"dgist-masters-degree-2023","eventDate":"2023-02","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[0].period and thesis: 2021.03 - 2023.02"},"links":[{"route":"cv/","translations":{"ko":{"label":"학력"},"en":{"label":"Education"}}},{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"학위 연구"},"en":{"label":"Thesis research"}}}],"translations":{"ko":{"body":"DGIST에서 로봇및기계전자공학 석사학위를 취득했습니다. 치아 교합 기반 하악골 골절 정복 계획 최적화를 연구했습니다.","post":"DGIST에서 로봇및기계전자공학 석사학위를 취득했습니다. 학위논문은 치아 교합을 기반으로 하악골 골절 정복 계획을 최적화하는 연구였습니다.\n\n수술로봇및증강현실연구실 수술내비게이션팀에서 2년간 컴퓨터 보조 수술과 정합을 연구했고, 같은 달 디지트랙에 합류해 수술내비게이션 소프트웨어 개발로 이어 갔습니다."},"en":{"body":"Completed my M.S. in Robotics and Mechatronics Engineering at DGIST, researching dental-occlusion-based virtual reduction planning for mandibular fracture surgery.","post":"I completed my M.S. in Robotics and Mechatronics Engineering at DGIST. My thesis optimised virtual reduction planning for mandibular fracture surgery based on dental occlusion.\n\nI spent two years researching computer-assisted surgery and registration with the surgical-navigation team of the Surgical Robotics and Augmented Reality Laboratory, and the same month I joined DIGITRACK to continue in surgical-navigation software."}}},
    {"id":"mandibular-conference-award-2023","eventDate":"2023","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"publications[3] and awards[1]: 14th Korean Society of Medical Robotics conference"},"links":[{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"하악골 골절 연구"},"en":{"label":"Mandibular fracture research"}}}],"translations":{"ko":{"body":"치아 교합 기반 턱뼈 모델 최적화 연구가 제14회 대한의료로봇학회 학술대회에서 구두 발표되어 우수논문상을 받았습니다. 공동저자로 참여했습니다.","post":"치아 교합 기반 턱뼈 모델 최적화 연구가 제14회 대한의료로봇학회 학술대회에서 구두 발표되어 우수논문상을 받았습니다. 저는 공동저자로 참여했습니다.\n\n2021년 말부터 이어 온 하악골 골절 정복 연구의 결과로, 수상은 공동 연구팀의 성과입니다. 이 연구는 이듬해 학술지 논문으로 이어졌습니다."},"en":{"body":"The occlusion-based jawbone model optimisation study was presented orally at the 14th Conference of the Korean Society of Medical Robotics and received a Best Paper Award. I contributed as a co-author.","post":"The occlusion-based jawbone model optimisation study was presented orally at the 14th Conference of the Korean Society of Medical Robotics and received a Best Paper Award. I contributed as a co-author.\n\nIt came out of the mandibular fracture reduction research I had been part of since late 2021, and the award belongs to the joint research team. The work led to a journal article the following year."}}},
    {"id":"accas-occlusion-paper-2022","eventDate":"2022","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"publications[4]: Dental Occlusion Model Using Arch Line, ACCAS 2022"},"links":[{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"하악골 골절 연구"},"en":{"label":"Mandibular fracture research"}}}],"translations":{"ko":{"body":"치열궁을 이용한 하악골 골절 수술용 치아 교합 모델 연구가 ACCAS 2022 학회 논문으로 발표되었습니다. 제1저자로 참여했습니다.","post":"치열궁을 이용한 하악골 골절 수술용 치아 교합 모델 연구(Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery)를 ACCAS 2022 국제학회 논문으로 발표했습니다. 제1저자로 참여했습니다.\n\n치열궁 곡선을 이용해 치아 교합을 모델링한 연구로, 석사과정에서 진행한 하악골 골절 정복 연구의 국제학회 발표였습니다."},"en":{"body":"Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery was presented as a conference paper at ACCAS 2022. I contributed as first author.","post":"I presented Dental Occlusion Model Using Arch Line for Mandibular Fracture Surgery as an international conference paper at ACCAS 2022, as first author.\n\nThe work models dental occlusion using the dental arch curve, and it was the international-conference presentation of the mandibular fracture reduction research from my M.S. programme."}}},
    {"id":"virtual-jawbone-presentation-2022","eventDate":"2022-11-25","datePrecision":"day","evidence":{"path":"data/public-cv.json","locator":"publications[5]: 13th Korean Society of Medical Robotics conference","dateSource":"data/activity-media.json M137 photo EXIF 2022-11-25"},"links":[{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"하악골 골절 연구"},"en":{"label":"Mandibular fracture research"}}}],"translations":{"ko":{"body":"하악골 골절 수술 가이드를 위한 가상 턱뼈 모델 재구성 연구가 제13차 대한의료로봇학회 학술대회에서 구두 발표되었습니다. 제1저자로 참여했습니다.","post":"하악골 골절 수술 가이드를 위한 가상 턱뼈 모델 재구성 연구를 제13차 대한의료로봇학회 학술대회에서 구두 발표했습니다. 제1저자로 참여했습니다.\n\n석사과정에서 진행한 하악골 골절 정복 연구를 국내 학회에서 소개한 자리였고, 이 연구 흐름은 이후 우수논문상과 학술지 논문으로 이어졌습니다."},"en":{"body":"The study on virtual jawbone model reconstruction for mandibular fracture surgery guidance was presented orally at the 13th Conference of the Korean Society of Medical Robotics. I contributed as first author.","post":"I gave an oral presentation, as first author, on virtual jawbone model reconstruction for mandibular fracture surgery guidance at the 13th Conference of the Korean Society of Medical Robotics.\n\nIt introduced my M.S. research on mandibular fracture reduction at a domestic conference, and this line of work later led to a Best Paper Award and a journal article."}}},
    {"id":"mandibular-research-start-2021","eventDate":"2021-12","datePrecision":"month","evidence":{"path":"js/portfolio-data.js","locator":"projects: mandibular-fracture.period, 2021.12 - 2023.02"},"links":[{"route":"projects/mandibular-fracture/","translations":{"ko":{"label":"하악골 골절 연구"},"en":{"label":"Mandibular fracture research"}}}],"translations":{"ko":{"body":"치아 교합과 골절면의 기하 정보를 이용한 하악골 골절 정복 최적화 연구를 시작했습니다.","post":"치아 교합과 골절면의 기하 정보를 이용한 하악골 골절 정복 최적화 연구를 시작했습니다. 치열을 점군으로 보고, 치열궁 곡선과 단면 방향을 잡고, 치아별 구조를 색으로 구분하는 작업부터 했습니다.\n\n기하학적으로 가능한 여러 정복 위치 가운데 교합을 반영하는 재현 가능한 표적이 필요했습니다. 이 연구는 석사 학위논문과 학술지 논문으로 이어졌습니다."},"en":{"body":"Began research on optimising mandibular fracture reduction using dental occlusion and fracture-surface geometry.","post":"I began research on optimising mandibular fracture reduction using dental occlusion and fracture-surface geometry. The first steps were viewing the dentition as a point cloud, setting the dental arch curve and section directions, and distinguishing individual tooth structures by colour.\n\nAmong the geometrically possible reduction positions, we needed a reproducible target that reflects occlusion. This research became my M.S. thesis and a journal article."}}},
    {"id":"ar-surgery-research-2021","eventDate":"2021-06","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[0].translations: multicentre oral and maxillofacial AR programme, 2021.06 - 2023.05"},"links":[{"route":"cv/","translations":{"ko":{"label":"연구 경력"},"en":{"label":"Research experience"}}}],"translations":{"ko":{"body":"구강악안면 AR 수술 다기관 과제에 참여하기 시작했습니다. Unity 기반 AR 내비게이션의 초기·지원 개발을 맡았습니다.","post":"구강악안면 AR 수술 다기관 과제에 참여하기 시작했습니다. Unity 기반 AR 내비게이션의 초기 개발과 지원 개발을 맡았고, 과제 참여는 2023년 5월까지 이어졌습니다.\n\n석사과정 첫 해에 수술 내비게이션을 AR로 다뤄 본 경험으로, 이후 SMCNavi의 HoloLens 연결과 OMFS VR로 이어지는 XR 작업보다 앞선 일이었습니다."},"en":{"body":"Joined a multicentre oral and maxillofacial AR surgery programme, contributing early and supporting development of Unity-based AR navigation.","post":"I joined a multicentre oral and maxillofacial AR surgery programme, contributing early and supporting development of Unity-based AR navigation; my involvement ran until May 2023.\n\nIt was my first-year M.S. experience of surgical navigation in AR, preceding the XR work that followed in SMCNavi's HoloLens connection and OMFS VR."}}},
    {"id":"dgist-masters-start-2021","eventDate":"2021-03","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[0].period: 2021.03 - 2023.02"},"links":[{"route":"cv/","translations":{"ko":{"label":"학력과 연구"},"en":{"label":"Education & research"}}}],"translations":{"ko":{"body":"DGIST 로봇및기계전자공학 석사과정을 시작하고 수술로봇및증강현실연구실의 수술내비게이션팀에서 연구했습니다.","post":"DGIST 로봇및기계전자공학 석사과정을 시작했습니다. 수술로봇및증강현실연구실의 수술내비게이션팀에서 컴퓨터 보조 수술과 정합을 연구했습니다.\n\n학부에서 기구 설계와 로봇 제어를 공부한 뒤, 의료영상과 수술 내비게이션으로 연구를 넓힌 시점입니다."},"en":{"body":"Started the M.S. programme in Robotics and Mechatronics Engineering at DGIST, researching with the surgical-navigation team in the Surgical Robotics and Augmented Reality Laboratory.","post":"I started the M.S. programme in Robotics and Mechatronics Engineering at DGIST, researching computer-assisted surgery and registration with the surgical-navigation team in the Surgical Robotics and Augmented Reality Laboratory.\n\nAfter studying mechanism design and robot control as an undergraduate, this is where my research widened into medical imaging and surgical navigation."}}},
    {"id":"kumoh-bachelors-degree-2021","eventDate":"2021-02","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"education[1].period: 2015.03 - 2021.02"},"links":[{"route":"cv/","translations":{"ko":{"label":"학력"},"en":{"label":"Education"}}}],"translations":{"ko":{"body":"금오공과대학교에서 기계시스템공학 학사학위를 취득했습니다. 학부에서 기구 설계, 기구학 모델링, 로봇 제어를 공부했습니다.","post":"금오공과대학교에서 기계시스템공학 학사학위를 취득했습니다. 학부에서 기구 설계, 기구학 모델링, 로봇 제어를 공부했고, 2019년부터 System & Vision Lab.에서 학부연구생으로 연구했습니다.\n\n마지막 학기에는 5절 링크 4족 보행 로봇 설계·제작을 마무리하고 특허 출원까지 이어 갔습니다."},"en":{"body":"Completed my B.S. in Mechanical System Engineering at Kumoh National Institute of Technology, with undergraduate work in mechanism design, kinematic modelling, and robot control.","post":"I completed my B.S. in Mechanical System Engineering at Kumoh National Institute of Technology, studying mechanism design, kinematic modelling and robot control, and working as an undergraduate researcher in the System & Vision Lab. from 2019.\n\nIn my final term I finished designing and building the five-bar-linkage quadruped robot and took it through to a patent application."}}},
    {"id":"quadruped-patent-application-2021","eventDate":"2021-01","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[3].filed: 2021.01"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허와 학부 연구"},"en":{"label":"Patents & undergraduate research"}}}],"translations":{"ko":{"body":"다관절 링크구조를 이용한 4족 보행 로봇에 관한 특허가 출원되었습니다.","post":"다관절 링크구조를 이용한 4족 보행 로봇에 관한 특허가 출원되었습니다. 2020년 4월부터 직접 설계하고 만든 5절 링크 기반 4족 보행 로봇이 바탕입니다.\n\n특허 도면은 로봇 전체와 5절 링크 다리를 모델링한 CAD에서 출발했습니다."},"en":{"body":"A patent application was filed for a quadruped walking robot using a multi-joint link structure.","post":"A patent application was filed for a quadruped walking robot using a multi-joint link structure, based on the five-bar-linkage quadruped I had designed and built since April 2020.\n\nThe patent drawings started from my CAD models of the whole robot and its five-bar linkage leg."}}},
    {"id":"quadruped-engineering-award-2020","eventDate":"2020","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[2]: 2020 Engineering Fair; education[1]: quadruped robot"},"links":[{"route":"cv/","translations":{"ko":{"label":"학부 연구와 수상"},"en":{"label":"Undergraduate research & awards"}}}],"translations":{"ko":{"body":"5절 링크 기반 4족 보행 로봇 프로젝트가 금오공과대학교 엔지니어링 페어 장려상을 받았습니다. 기구 설계, 기구학 모델링과 제어 구현을 수행했습니다.","post":"5절 링크 기반 4족 보행 로봇 프로젝트가 금오공과대학교 엔지니어링 페어 장려상을 받았습니다. 기구 설계, 기구학 모델링, 제어 구현을 직접 수행했습니다.\n\n흰 링크로 몸체를 다시 만들고 서보와 제어 보드를 연결해, 받침 위에서 다리가 움직이는 단계까지 만들었습니다. 설계가 실제 장치가 되는 과정을 처음부터 끝까지 겪은 프로젝트입니다."},"en":{"body":"The five-bar-linkage quadruped robot project received an Encouragement Prize at the Kumoh Engineering Fair. My work covered mechanism design, kinematic modelling, and control implementation.","post":"My five-bar-linkage quadruped robot project received an Encouragement Prize at the Kumoh Engineering Fair. I carried out the mechanism design, kinematic modelling and control implementation.\n\nI rebuilt the body with white linkages and wired servos to a control board until the legs moved on a stand. It took me through the whole path from a design to a physical device."}}},
    {"id":"ros-training-award-2020","eventDate":"2020","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[3]: 2020 ROS-based autonomous-driving training"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"ROS 기반 자율주행 교육 경진에서 동상을 받았습니다.","post":"ROS 기반 자율주행 교육 경진에서 동상을 받았습니다. 기계시스템공학을 공부하던 학부 시절, ROS로 자율주행을 다룬 교육 프로그램의 경진 결과입니다."},"en":{"body":"Received a Bronze Prize in ROS-based autonomous-driving training.","post":"I received a Bronze Prize in a ROS-based autonomous-driving training competition, the result of a training programme on autonomous driving with ROS during my undergraduate studies in mechanical system engineering."}}},
    {"id":"hanger-patent-application-2019","eventDate":"2019-08","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[4].filed: 2019.08"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허 목록"},"en":{"label":"Patent list"}}}],"translations":{"ko":{"body":"탄성부를 포함하는 옷걸이에 관한 특허가 출원되었습니다.","post":"탄성부를 포함하는 옷걸이에 관한 특허가 출원되었습니다. 발명동아리 활동을 하던 학부 시절에 낸 특허 출원 가운데 하나입니다."},"en":{"body":"A patent application was filed for a clothes hanger with an elastic section.","post":"A patent application was filed for a clothes hanger with an elastic section, one of the applications I filed as an undergraduate during my invention-club years."}}},
    {"id":"carrier-patent-application-2019","eventDate":"2019-01","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[5].filed: 2019.01"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허 목록"},"en":{"label":"Patent list"}}}],"translations":{"ko":{"body":"조립하여 수납공간을 조절할 수 있는 캐리어에 관한 특허가 출원되었습니다.","post":"조립하여 수납공간을 조절할 수 있는 캐리어에 관한 특허가 출원되었습니다. 발명동아리 활동을 하던 학부 시절에 낸 특허 출원 가운데 하나입니다."},"en":{"body":"A patent application was filed for an assemblable carrier with adjustable storage space.","post":"A patent application was filed for an assemblable carrier with adjustable storage space, one of the applications I filed as an undergraduate during my invention-club years."}}},
    {"id":"ism-launcher-paper-2019","eventDate":"2019-01-25","datePrecision":"day","evidence":{"path":"data/public-cv.json","locator":"publications[6]: Design of Ping-Pong Ball Launcher, ISM 2019","dateSource":"data/activity-media.json M183 photo, 2019-01-25"},"links":[{"route":"cv/","translations":{"ko":{"label":"논문·학회 발표"},"en":{"label":"Publications & presentations"}}}],"translations":{"ko":{"body":"탁구공 발사장치 설계 연구가 ISM 2019 국제 메카트로닉스 심포지엄의 학회 논문으로 발표되었습니다. 제1저자로 참여했습니다.","post":"탁구공 발사장치 설계 연구(Design of Ping-Pong Ball Launcher)를 ISM 2019 국제 메카트로닉스 심포지엄에서 학회 논문으로 발표했습니다. 제1저자로 참여했고, 현장에서는 포스터로 발표했습니다.\n\n학부 시절 제1저자로 쓴 학회 논문으로, 정장 차림의 참가자들과 단체 사진도 남겼습니다."},"en":{"body":"Design of Ping-Pong Ball Launcher was presented as a conference paper at ISM 2019, the International Symposium on Mechatronics. I contributed as first author.","post":"I presented Design of Ping-Pong Ball Launcher as a conference paper at ISM 2019, the International Symposium on Mechatronics, as first author, with a poster on site.\n\nIt was a first-author conference paper from my undergraduate years, and I left with a group photo alongside the other participants."}}},
    {"id":"triz-grand-prize-2019","eventDate":"2019","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[4]: 2019 International TRIZ Competition"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"국제 TRIZ 경진대회 대상을 받았습니다.","post":"국제 TRIZ 경진대회에서 대상을 받았습니다. 시상이 끝난 뒤 인증서를 든 참가자들과 나란히 사진을 남겼습니다."},"en":{"body":"Received the Grand Prize at the International TRIZ Competition.","post":"I received the Grand Prize at the International TRIZ Competition, and after the ceremony I stood for a photo with the other participants holding their certificates."}}},
    {"id":"startup-idea-award-2019","eventDate":"2019","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[5]: 2019 Startup Idea Competition"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"금오공과대학교 창업아이디어 경진대회 최우수상을 받았습니다.","post":"금오공과대학교 창업아이디어 경진대회에서 최우수상을 받았습니다. 세 명이 함께한 팀으로 수상했습니다."},"en":{"body":"Received the Grand Prize in the Startup Idea Competition at Kumoh National Institute of Technology.","post":"I received the Grand Prize in the Startup Idea Competition at Kumoh National Institute of Technology, as part of a team of three."}}},
    {"id":"invention-sponsor-award-2019","eventDate":"2019","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[6]: 2019 University Creative Invention Contest"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"대학창의발명대회에서 후원기관상을 받았습니다.","post":"2019 대학창의발명대회에서 후원기관상을 받았습니다. 시상식 무대 앞에서 팀원들과 함께 상장을 들었습니다."},"en":{"body":"Received a Sponsor’s Award at the University Creative Invention Contest.","post":"I received a Sponsor's Award at the 2019 University Creative Invention Contest, holding the certificate with my teammates in front of the stage."}}},
    {"id":"green-earth-award-2019","eventDate":"2019","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[7]: 2019 GREEN Earth Competition"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"GREEN 지구 공모전에서 우수상을 받았습니다.","post":"GREEN 지구 공모전에서 우수상을 받았습니다. 발명동아리 활동과 함께 여러 공모전에 도전하던 2019년의 결과 가운데 하나입니다."},"en":{"body":"Received an Excellence Award in the GREEN Earth Competition.","post":"I received an Excellence Award in the GREEN Earth Competition, one of several competition results from 2019, a year I spent entering contests alongside invention-club work."}}},
    {"id":"undergraduate-research-2019","eventDate":"2019","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"education[1].translations: System & Vision Lab undergraduate researcher, 2019 - 2020"},"links":[{"route":"cv/","translations":{"ko":{"label":"학부 연구"},"en":{"label":"Undergraduate research"}}}],"translations":{"ko":{"body":"System & Vision Lab.에서 학부연구생으로 연구를 시작했습니다.","post":"금오공과대학교 System & Vision Lab.에서 학부연구생으로 연구를 시작했습니다. 학부연구생 활동은 2020년까지 이어졌습니다."},"en":{"body":"Started undergraduate research in the System & Vision Lab.","post":"I started undergraduate research in the System & Vision Lab. at Kumoh National Institute of Technology, and continued as an undergraduate researcher through 2020."}}},
    {"id":"paper-cup-patent-application-2015","eventDate":"2015-08","datePrecision":"month","evidence":{"path":"data/public-cv.json","locator":"patents[6].filed: 2015.08"},"links":[{"route":"cv/","translations":{"ko":{"label":"특허 목록"},"en":{"label":"Patent list"}}}],"translations":{"ko":{"body":"일회용 종이컵 수거함에 관한 특허가 출원되었습니다.","post":"일회용 종이컵 수거함에 관한 특허가 출원되었습니다. 대학에 들어간 첫 해에 낸 특허 출원으로, 같은 해 대학창의발명대회 우수상도 받았습니다."},"en":{"body":"A patent application was filed for a disposable paper-cup collection bin.","post":"A patent application was filed for a disposable paper-cup collection bin. It was filed in my first university year, the same year I received an Excellence Award at the University Creative Invention Contest."}}},
    {"id":"invention-excellence-award-2015","eventDate":"2015","datePrecision":"year","evidence":{"path":"data/public-cv.json","locator":"awards[8]: 2015 University Creative Invention Contest"},"links":[{"route":"cv/","translations":{"ko":{"label":"수상 목록"},"en":{"label":"Awards"}}}],"translations":{"ko":{"body":"대학창의발명대회에서 우수상을 받았습니다.","post":"대학창의발명대회에서 우수상을 받았습니다. 대학 첫 해의 수상이었고, 2019년에는 같은 대회에서 후원기관상을 받았습니다."},"en":{"body":"Received an Excellence Award at the University Creative Invention Contest.","post":"I received an Excellence Award at the University Creative Invention Contest in my first university year; in 2019 I received a Sponsor's Award at the same contest."}}}
  ];

  return {
    homeProjectSlugs: ['surgical-navigation', 'digital-occlusion-workflow', 'mandibular-fracture', 'life-careverse'],
    homeNewsIds: ['blog-series-2026', 'view-anything-v0-1-0', 'omfs-vr-poster-2026'],
    news: news,
    projectTable: projectTable,
    capabilities: capabilities,
    tiers: tiers,
    impactMetrics: impactMetrics,
    projects: projects,
    highlights: highlights
  };
});

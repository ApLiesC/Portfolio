
export const civetProjectContent = {


  // 01 — The problem
  problem: {
    number: '01',
    title: 'The problem',
    heading: 'Observing The Large Spotted Civet',
    description: [
      'At Chiang Mai Zoo, monitoring the large spotted civet requires staff to observe the animal continuously and manually record its behavior. This includes noting what the civet is doing, when each behavior starts and stops, and how frequently it occurs.',

      'Keeping track of these details over long periods is time-consuming and requires constant attention. Important observations can also be difficult to record consistently.',

      'With CCTV cameras already capturing the animal’s activity, there is an opportunity to use computer vision to help automate this process.',
    ],
  },



  // 02 — Understanding the animal
  animal: {
    number: '02',
    title: 'Understanding the animal',

    understanding: {
      heading: 'Understanding The Civet’s Behaviors',
      description: [
        'Before developing the monitoring system, I needed to understand the civet’s observable behaviors and how they are recorded by animal care staff.',

        'For monitoring purposes, these behaviors can be grouped into two main categories:',
      ],

      categories: [
        {
          name: 'Inactive behaviors',
          behaviors: [
            'Resting',
            'Sleeping',
            'Napping',
            'Sitting',
            'Standing',
          ],
        },
        {
          name: 'Active behaviors',
          behaviors: [
            'Locomotion or walking',
            'Feeding',
            'Drinking',
            'Urination',
            'Defecation',
            'Grooming',
            'Territorial marking',
            'Pacing with mate',
          ],
        },
      ],
    },

    
    dataCollection: {
      heading: 'How Behaviors Are Currently Being Recorded',

      description: [
        'Animal care staff use an existing recording table to document the civet’s behavior. I used this table as a reference when designing the system’s outputs, ensuring that the generated records follow a familiar structure and support the staff’s existing monitoring workflow.',
      ],

      recordTypes: [
        {
          number: '01',
          name: 'Activity records',
          description: 'Record the start and end time of each overall activity state.',
          records: [
            {
              name: 'Inactive',
              description: 'When the civet is resting or inactive.',
            },
            {
              name: 'Active',
              description: 'When the civet is performing an active behavior.',
            },
            {
              name: 'Mating',
              description: 'When mating behavior is observed.',
            },
            {
              name: 'Not Visible',
              description: 'When the civet cannot be seen in the camera footage.',
            },
          ],
        },
        {
          number: '02',
          name: 'Specific behavior records',
          description: 'For selected behaviors, record when each behavior occurs and how frequently it happens.',
          records: [
            { name: 'Feeding' },
            { name: 'Drinking' },
            { name: 'Territorial marking' },
            { name: 'Grooming' },
            { name: 'Excretion' },
          ],
        },
      ],
    },

    systemOutputs: {
      heading: 'Defining the Monitoring Scope',

      description: [
        'Given the 2–3 month development timeframe and the limited CCTV footage provided by the zoo, I narrowed the project to three fundamental behaviors: eating, locomotion, and resting. The available footage mainly showed the civet in these three states, providing the visual examples needed to begin building and training the models.',
        'However, the footage varied in visibility, lighting conditions, camera angles, and the civet’s position within the enclosure. Some behaviors were also difficult to distinguish from a single frame, meaning they would require more diverse examples and additional analysis over time to detect reliably. Rather than expanding the scope beyond what the dataset could support, I focused on these three core behaviors as a practical starting point for activity monitoring.'
      ],

      behaviors: [
        {
          name: 'Eating',
          label: 'Feeding',
          description: 'Identifying when the civet is eating.',
        },
        {
          name: 'Locomotion',
          description: 'Detecting when the civet is moving or walking.',
        },
        {
          name: 'Resting',
          description: 'Identifying when the civet is stationary and resting.',
        },
      ],
    },

  },


  // 03 — Understanding the animal
  buildingDataset: {
    number: '03',
    title: 'Building the dataset',

    availableFootage: {
      heading: '3.1 Understanding the available footage',
      description: [
        'The dataset provided by Chiang Mai Zoo consisted of two main types of CCTV footage: short video clips showing specific civet behaviors, and longer continuous recordings ranging from approximately one hour to whole day/night.',

        'The recordings covered different lighting conditions, from bright daytime footage to dark nighttime scenes. They also came from all four CCTV camera views, providing different angles, distances, and perspectives of the enclosure.',

        'This gave me a variety of footage to work with, but the recordings were not yet organized into a format suitable for training. I first needed to review and prepare the videos before extracting images for the models.',
      ],

      cameraViews: [
        'Camera 01',
        'Camera 02',
        'Camera 03',
        'Camera 04',
      ],

      lightingConditions: [
        'Daytime footage',
        'Nighttime footage',
      ],
    },

    preparingClips: {
      heading: '3.2 Preparing the video clips',
      description: [
        'Before extracting frames, I reviewed both the short clips and longer CCTV recordings, trimming them into smaller video segments that showed the three target behaviors: eating, locomotion, and resting.',

        'For longer recordings, this helped isolate relevant moments instead of processing hours of footage where the civet might be absent or difficult to identify. I kept the original recordings unchanged and used the trimmed clips as the starting point for dataset preparation.',
      ],
    },

    imageDataset: {
      heading: '3.3 Preparing the civet detection dataset',

      frameExtraction: {
        label: 'A',
        title: 'Frame extraction',
        description: [
          "I extracted frames from the prepared video clips at selected intervals. The sampling interval varied depending on the video length and the civet's movement. Clips showing more movement required more frequent frame extraction to capture different positions, while clips with little movement could use wider intervals to avoid collecting too many nearly identical images.",
        ],
      },

      frameSelection: {
        label: 'B',
        title: 'Frame selection',
        description: [
          'I reviewed the extracted frames individually and selected images that represented a range of conditions. This included different body positions and orientations, movement, camera views, distances, and lighting conditions.',
          'I also kept challenging examples, such as partially obscured civets and images where the animal blended into the enclosure background. The goal was to build a diverse dataset rather than simply collect a large number of similar frames.',
        ],
      },

      imageEnhancement: {
        label: 'C',
        title: 'Image enhancement',
        description: [
          'CCTV footage, particularly at night, can contain noise, low contrast, and uneven brightness. I applied image enhancement to make the civet easier to distinguish from its surroundings.',
          'The preprocessing pipeline used several techniques:',
        ],
        techniques: [
          {
            name: 'Grayscale conversion',
            description: 'Converted images to grayscale to focus on brightness and contrast information.',
          },
          {
            name: 'Gaussian smoothing',
            description: 'Reduced image noise and small visual variations.',
          },
          {
            name: 'CLAHE',
            description: 'Improved local contrast to make details more visible in darker or less distinct areas.',
          },
          {
            name: 'Gamma correction',
            description: 'Adjusted image brightness to improve visibility in different lighting conditions.',
          },
        ],
        comparisonDescription: [
          "I compared the enhanced images with their originals to make sure important details, such as the civet's body outline, legs, snout, and fur pattern, remained visible.",
        ],
      },

      annotation: {
        label: 'D',
        title: 'Annotation',
        description: [
          'I uploaded the selected and enhanced images to Roboflow and annotated the visible objects using bounding boxes.',
        ],
        classes: [
          {
            name: 'Civet',
            description: 'A bounding box around the visible extent of the animal.',
          },
          {
            name: 'Food tray',
            description: 'A bounding box around the food tray when it was visible and contained food.',
          },
        ],
        conclusion: [
          'These annotations provided the object detection model with labeled examples to learn from.',
        ],
      },

      datasetExport: {
        label: 'E',
        title: 'Dataset splitting and export',
        description: [
          'After reviewing the annotations, I organized the images into training, validation, and test sets. An important part of this process was splitting the data by source video rather than randomly assigning individual frames.',
          'This meant that images extracted from the same video clip were kept together in a single split. I avoided placing frames from one clip across training, validation, and test sets because similar frames could otherwise appear in both the training data and evaluation data, leading to overly optimistic results.',
        ],
        splitSummary: {
          total: null,
          training: {
            count: null,
            percentage: null,
          },
          validation: {
            count: null,
            percentage: null,
          },
          test: {
            count: null,
            percentage: null,
          },
        },
        conclusion: [
          'I then exported the dataset in YOLO format, making it ready for training the object detection model.',
        ],
      },

    },

    
    behaviorClassification: {
      heading: '3.4 Preparing the behavior classification dataset',

      cropping: {
        label: 'A',
        title: 'Cropping the civet',
        description: [
          'After training the civet detector, I used it to prepare a second dataset for behavior classification.',
          'Rather than labeling the full CCTV frames again, I ran the enhanced frames through the trained detector and used its civet bounding boxes to crop the animal from each image. This removed much of the surrounding scene and allowed the classification model to focus on the civet itself.',
        ],
      },

      labeling: {
        label: 'B',
        title: 'Assigning behavior labels',
        description: [
          'I reviewed the resulting crops to make sure the animal was clearly visible, then uploaded them to Roboflow and assigned each image one of two behavior labels:',
        ],
        classes: [
          {
            name: 'Eating',
            description: 'The civet lowers its head toward food while eating.',
          },
          {
            name: 'Resting',
            description: 'The civet remains stationary in a resting position.',
          },
        ],
        note: 'Locomotion was not included as a classification label because it would be handled differently in the monitoring pipeline. Instead of recognizing it from an individual image, the system would determine locomotion by analyzing the civet’s movement across consecutive frames.',
      },

      datasetSplit: {
        label: 'C',
        title: 'Dataset splitting',
        description: [
          'I also kept the classification dataset separated by source video, following the same principle as the detection dataset. Crops originating from the same clip stayed in the same training, validation, or test split.',
        ],
      },

      datasetExport: {
        label: 'D',
        title: 'Dataset export',
        description: [
          'The classification dataset contained [TOTAL] cropped images, divided as follows:',
        ],
        splitSummary: {
          training: { count: null, percentage: null },
          validation: { count: null, percentage: null },
          test: { count: null, percentage: null },
          total: null,
        },
        conclusion: [
          'Finally, I exported the labeled crops in the format required for classification training.',
        ],
      },
    },

  },



  // 04 Teaching the AI
  teachingAI: {
    number: '04',
    title: 'Training the AI Models',

    description: [
      'After preparing the datasets, I trained two AI models to handle different parts of the monitoring task: one to detect the civet and food tray in CCTV footage, and another to classify the civet’s behavior.',
      'I used models from the YOLO11 family, starting with object detection before moving on to behavior classification.',
    ],

    detection: {
      heading: '4.1 Civet and Food Tray Detection',
      model: 'YOLO11n',
      modelType: 'Object Detection',

      description: [
        'I started with a pretrained YOLO11n model and fine-tuned it using my annotated CCTV dataset.',
        'I chose the nano version because it offers a lightweight approach to object detection, making it suitable for a monitoring system that needs to process CCTV footage efficiently.',
        'The model was trained to locate two objects: the civet and the food tray. It identifies each object using a bounding box, allowing the system to locate the civet in each frame and extract its image for behavior classification.',
        'I used the best-performing model checkpoint for testing and to detect and crop the civet from images used to prepare the classification dataset.',
      ],

      trainingConfig: [
        { setting: 'Epochs', value: '50' },
        { setting: 'Image size', value: '640 × 640' },
        { setting: 'Batch size', value: '4' },
        { setting: 'Early stopping patience', value: '12' },
      ],

      performance: {
        heading: 'Detection performance',
        metrics: [
          { name: 'mAP50', value: '[VALUE]' },
          { name: 'mAP50-95', value: '[VALUE]' },
          { name: 'Precision', value: '[VALUE]' },
          { name: 'Recall', value: '[VALUE]' },
        ],
      },
    },

    classification: {
      heading: '4.2 Behavior Classification',
      model: 'YOLO11n-cls',
      modelType: 'Image Classification',

      description: [
        'After training the detection model, I used YOLO11n-cls to classify the civet’s behavior from the cropped images.',
        'I chose the classification version of the YOLO11 nano model to keep the approach consistent with the detection stage while allowing the model to focus on the civet rather than the full CCTV scene.',
        'Locomotion was not included as a classification category. Instead, it would be identified separately through movement analysis in the monitoring pipeline by tracking changes in the civet’s position across consecutive frames.',
        'I fine-tuned the classifier using the cropped and labeled civet images, then evaluated its predictions using the held-out test dataset.',
      ],

      classes: [
        {
          name: 'Eating',
          description: 'The civet lowers its head toward food while eating.',
        },
        {
          name: 'Resting',
          description: 'The civet remains stationary in a resting position.',
        },
      ],

      trainingConfig: [
        { setting: 'Epochs', value: '100' },
        { setting: 'Image size', value: '224 × 224' },
        { setting: 'Batch size', value: '16' },
        { setting: 'Early stopping patience', value: '20' },
      ],

      performance: {
        heading: 'Classification performance',
        metrics: [
          { name: 'Accuracy', value: '[VALUE]' },
          { name: 'Precision', value: '[VALUE]' },
          { name: 'Recall', value: '[VALUE]' },
          { name: 'F1-score', value: '[VALUE]' },
        ],
      },
    },
  },


}
